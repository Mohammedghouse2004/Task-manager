import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axioInstance";
import { useDispatch, useSelector } from "react-redux";
import {
  signInFailure,
  signInStart,
  signInSuccess,
} from "../../redux/slice/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { loading } = useSelector((state) => state.user);

  // =========================
  // HANDLE LOGIN
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Email validation
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // Password validation
    if (!password) {
      setError("Please enter the password");
      return;
    }

    try {
      setError("");

      console.log("LOGIN STARTED");

      dispatch(signInStart());

      // API Request
      const response = await axiosInstance.post(
        "/auth/sign-in",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("LOGIN RESPONSE:", response.data);

      // Save user in redux
      dispatch(signInSuccess(response.data));

      console.log("REDIRECTING USER");

      // Navigate based on role
      if (response.data.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }

    } catch (error) {

      console.log("LOGIN ERROR:", error);

      if (error.response && error.response.data.message) {

        setError(error.response.data.message);

        dispatch(
          signInFailure(error.response.data.message)
        );

      } else {

        setError("Something went wrong. Please try again!");

        dispatch(
          signInFailure(
            "Something went wrong. Please try again!"
          )
        );
      }
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white items-center justify-center p-10">

        <div className="max-w-md">

          <h1 className="text-4xl font-bold mb-4">
            Welcome Back 👋
          </h1>

          <p className="text-lg opacity-80 leading-relaxed">
            Continue managing your tasks and stay productive with TaskFlow.
          </p>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">

        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-2xl p-8">

          {/* HEADER */}
          <div className="text-center mb-6">

            <h2 className="text-3xl font-bold text-gray-800">
              Login to your account
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Enter your credentials to continue
            </p>

          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* EMAIL */}
            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Email Address"
              className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            {/* PASSWORD */}
            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="Password"
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              />

              <button
                type="button"
                className="absolute right-3 top-4 text-gray-500"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-[1.02] transition disabled:opacity-70"
            >
              {loading ? "Loading..." : "Login"}
            </button>

          </form>

          {/* FOOTER */}
          <p className="text-sm text-center text-gray-600 mt-5">

            Don’t have an account?{" "}

            <Link
              to="/signup"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign Up
            </Link>

          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;