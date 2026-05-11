import React, { useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import DashboardLayout from "../../components/DashboardLayout"

import SelectedUsers from "../../components/SelectedUsers"
import TodoListInput from "../../components/TodoListInput"
import AddAttachmentsInput from "../../components/AddAttachmentsInput"
import axiosInstance from "../../utils/axioInstance"
import toast from "react-hot-toast"
import Modal from "../../components/Modal"
import DeleteAlert from "../../components/DeleteAlert"

const CreateTask = () => {
  const location = useLocation()
  const { taskId } = location.state || {}
  const navigate = useNavigate()

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: "",   // ✅ string for input[type="date"]
    assignedTo: [],
    todoChecklist: [],
    attachments: [],
  })

  const [currentTask, setCurrentTask] = useState(null)
  const [error, setError] = useState("")
  const [openDeleteAlert, setOpenDeleteAlert] = useState(false)

  const handleValueChange = (key, value) => {
    setTaskData((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const createTask = async () => {
    try {
      const todolist = taskData.todoChecklist.map((item) => ({
        text: item,
        completed: false,
      }))

      await axiosInstance.post("/tasks/create", {
        ...taskData,
        startDate: new Date().toISOString(), // ✅ auto start date
        dueDate: new Date(taskData.dueDate).toISOString(),
        todoChecklist: todolist,
      })

      toast.success("Task created successfully!")
      navigate("/admin/tasks")
    } catch (err) {
      console.log(err)
      toast.error("Error creating task!")
    }
  }

  const updateTask = async () => {
    try {
      const todolist = taskData.todoChecklist.map((item) => {
        const prev = currentTask?.todoChecklist || []
        const match = prev.find((t) => t.text === item)

        return {
          text: item,
          completed: match ? match.completed : false,
        }
      })

      await axiosInstance.put(`/tasks/${taskId}`, {
        ...taskData,
        dueDate: new Date(taskData.dueDate).toISOString(),
        todoChecklist: todolist,
      })

      toast.success("Task updated successfully!")
    } catch (err) {
      console.log(err)
      toast.error("Error updating task!")
    }
  }

  const getTaskDetailsById = async () => {
    try {
      const res = await axiosInstance.get(`/tasks/${taskId}`)
      const data = res.data

      setCurrentTask(data)

      setTaskData({
        title: data.title,
        description: data.description,
        priority: data.priority,
        dueDate: data.dueDate?.split("T")[0] || "",
        assignedTo: data.assignedTo.map((u) => u._id),
        todoChecklist: data.todoChecklist.map((t) => t.text),
        attachments: data.attachments || [],
      })
    } catch (err) {
      console.log(err)
    }
  }

  const deleteTask = async () => {
    try {
      await axiosInstance.delete(`/tasks/${taskId}`)
      toast.success("Task deleted!")
      navigate("/admin/tasks")
    } catch (err) {
      console.log(err)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")

    if (!taskData.title.trim()) return setError("Title is required!")
    if (!taskData.description.trim()) return setError("Description is required!")
    if (!taskData.dueDate) return setError("Due date is required!")
    if (taskData.assignedTo.length === 0) return setError("Assign at least one user!")
    if (taskData.todoChecklist.length === 0) return setError("Add at least one todo!")

    taskId ? updateTask() : createTask()
  }

  useEffect(() => {
    if (taskId) getTaskDetailsById()
  }, [taskId])

  return (
    <DashboardLayout activeMenu="Create Task">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-black">
          {taskId ? "Update Task" : "Create Task"}
        </h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            placeholder="Task Title"
            value={taskData.title}
            onChange={(e) => handleValueChange("title", e.target.value)}
            className="w-full p-3 border rounded-lg text-black"
          />

          <textarea
            placeholder="Description"
            value={taskData.description}
            onChange={(e) => handleValueChange("description", e.target.value)}
            className="w-full p-3 border rounded-lg text-black"
          />

          {/* ✅ NEW GRID (Priority + Due Date) */}
          <div className="grid md:grid-cols-2 gap-4">

            <div>
              <label className="text-sm text-gray-500">Priority</label>
              <select
                value={taskData.priority}
                onChange={(e) => handleValueChange("priority", e.target.value)}
                className="w-full p-3 border rounded-lg text-black"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-500">Due Date</label>
              <input
                type="date"
                value={taskData.dueDate}
                onChange={(e) => handleValueChange("dueDate", e.target.value)}
                className="w-full p-3 border rounded-lg text-black"
              />
            </div>

          </div>

          <SelectedUsers
            selectedUser={taskData.assignedTo}
            setSelectedUser={(val) => handleValueChange("assignedTo", val)}
          />

          <TodoListInput
            todoList={taskData.todoChecklist}
            setTodoList={(val) => handleValueChange("todoChecklist", val)}
          />

          <AddAttachmentsInput
            attachments={taskData.attachments}
            setAttachments={(val) => handleValueChange("attachments", val)}
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-lg"
          >
            {taskId ? "Update Task" : "Create Task"}
          </button>
        </form>

        {taskId && (
          <button
            onClick={() => setOpenDeleteAlert(true)}
            className="mt-4 text-red-500"
          >
            Delete Task
          </button>
        )}
      </div>

      <Modal
        isOpen={openDeleteAlert}
        onClose={() => setOpenDeleteAlert(false)}
        title="Delete Task"
      >
        <DeleteAlert content="Are you sure?" onDelete={deleteTask} />
      </Modal>
    </DashboardLayout>
  )
}

export default CreateTask