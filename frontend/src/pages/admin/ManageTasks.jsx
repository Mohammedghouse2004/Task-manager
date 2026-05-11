import React, { useEffect, useState } from "react"
import DashboardLayout from "../../components/DashboardLayout"
import { useNavigate } from "react-router-dom"
import axiosInstance from "../../utils/axioInstance"
import TaskStatusTabs from "../../components/TaskStatusTabs"
import { FaFileLines } from "react-icons/fa6"
import TaskCard from "../../components/TaskCard"
import toast from "react-hot-toast"

const ManageTasks = () => {
  const [allTasks, setAllTasks] = useState([])
  const [tabs, setTabs] = useState([])
  const [filterStatus, setFilterStatus] = useState("All")

  const navigate = useNavigate()

  const getAllTasks = async () => {
    try {
      const response = await axiosInstance.get("/tasks", {
        params: {
          status: filterStatus === "All" ? "" : filterStatus,
        },
      })

      if (response?.data) {
        setAllTasks(response.data?.tasks || [])
      }

      const statusSummary = response.data?.statusSummary || {}

      const statusArray = [
        { label: "All", count: statusSummary.all || 0 },
        { label: "Pending", count: statusSummary.pendingTasks || 0 },
        { label: "In Progress", count: statusSummary.inProgressTasks || 0 },
        { label: "Completed", count: statusSummary.completedTasks || 0 },
      ]

      setTabs(statusArray)
    } catch (error) {
      console.log("Error fetching tasks: ", error)
    }
  }

  const handleClick = (taskData) => {
    navigate("/admin/create-task", { state: { taskId: taskData._id } })
  }

  const handleDownloadReport = async () => {
    try {
      const response = await axiosInstance.get("/reports/export/tasks", {
        responseType: "blob",
      })

      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement("a")

      link.href = url
      link.setAttribute("download", "tasks_details.xlsx")
      document.body.appendChild(link)

      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      toast.error("Error downloading report")
    }
  }

  useEffect(() => {
    getAllTasks()
  }, [filterStatus])

  const getCount = (status) => {
    if (status === "All") return allTasks.length
    return allTasks.filter((t) => t.status === status).length
  }

  return (
    <DashboardLayout activeMenu={"Manage Task"}>
      <div className="px-6 py-6 space-y-8">

        {/* 🔥 HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-3xl font-bold text-white">My Tasks</h2>

          <button
            onClick={handleDownloadReport}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg text-white shadow-lg"
          >
            <FaFileLines />
            Download Report
          </button>
        </div>

        {/* 🔥 FILTER TABS */}
        <div className="flex gap-6 text-gray-300 font-medium">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setFilterStatus(tab.label)}
              className={`flex items-center gap-2 ${
                filterStatus === tab.label
                  ? "text-white font-semibold"
                  : ""
              }`}
            >
              {tab.label}
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* 🔥 STATS CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <StatCard title="Total Tasks" value={getCount("All")} color="blue" />
          <StatCard title="Pending Tasks" value={getCount("Pending")} color="yellow" />
          <StatCard title="In Progress" value={getCount("In Progress")} color="green" />
          <StatCard title="Completed" value={getCount("Completed")} color="red" />
        </div>

        {/* 🔥 TASK LIST */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allTasks.map((item) => (
            <TaskCard
              key={item._id}
              title={item.title}
              description={item.description}
              priority={item.priority}
              status={item.status}
              progress={item.progress}
              createdAt={item.createdAt}
              dueDate={item.dueDate}
              assignedTo={item.assignedTo?.map((u) => u.profileImageUrl)}
              attachmentCount={item.attachments?.length || 0}
              completedTodoCount={item.completedTodoCount || 0}
              todoChecklist={item.todoChecklist || []}
              onClick={() => handleClick(item)}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ManageTasks

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: "border-blue-500",
    yellow: "border-yellow-500",
    green: "border-green-500",
    red: "border-red-500",
  }

  return (
    <div className={`bg-white rounded-xl p-5 border-l-4 ${colors[color]} shadow-md`}>
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
    </div>
  )
}