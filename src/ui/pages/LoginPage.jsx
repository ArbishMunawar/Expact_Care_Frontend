import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import LoginManImage from "../../assets/images/LoginImg.png";
import { useNavigate } from "react-router-dom";
const LoginPage = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto ">
      <div className="bg-white w-full lg:max-w-[70%] rounded-[30px] md:rounded-[40px] overflow-hidden flex flex-col md:flex-row relative shadow-2xl my-auto ">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 z-50 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-all"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="w-full md:w-1/2 relative h-[280px] md:h-auto overflow-hidden">
          <img
            src={LoginManImage}
            alt="Traveler"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/5" />

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] text-center">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-white">
              <p className="font-semibold text-lg">
                Welcome to the Expat Cares
              </p>
              <p className="text-sm opacity-90 mt-0.5">Login to explore</p>

              <div className="flex justify-center gap-1.5 mt-4">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div
                    key={dot}
                    className={`h-1.5 rounded-full transition-all ${dot === 2 ? "w-4 bg-white" : "w-1.5 bg-white/40"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-14 flex flex-col justify-center bg-white">
          <div className="text-center mb-8">
            <h4 className="text-[#0052CC] font-bold text-sm uppercase tracking-[0.2em] mb-2">
              Login
            </h4>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A]">
              Welcome Back
            </h2>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC] transition-all"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC] transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-[46px] text-gray-400"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="text-right">
              <button
                type="button"
                className="text-[#0052CC] text-sm font-bold hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button className="w-full bg-[#0052CC] text-white py-4 rounded-full font-bold text-lg shadow-lg shadow-blue-200 hover:bg-[#0041a3] transition-all transform active:scale-[0.98]">
              Log In
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-400 text-sm font-semibold mb-6">
              Sign in With
            </p>
            <div className="flex justify-center gap-5">
              <button className="p-3 rounded-full border border-gray-100 hover:bg-gray-50 transition-all shadow-sm">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  className="w-6 h-6"
                  alt="Google"
                />
              </button>

              <button className="p-3 rounded-full border border-gray-100 hover:bg-gray-50 transition-all shadow-sm">
                <svg
                  className="w-6 h-6 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.152 6.896c-.548 0-1.411-.516-2.438-.516-1.357 0-2.714.811-3.414 2.015-1.44 2.443-.37 6.027 1.036 8.041.69 1.004 1.503 2.115 2.58 2.074 1.036-.041 1.431-.67 2.686-.67 1.254 0 1.61.67 2.686.63 1.114-.02 1.802-.994 2.483-1.994.787-1.155 1.114-2.27 1.134-2.332-.02-.01-2.176-.836-2.201-3.32-.025-2.074 1.696-3.07 1.776-3.12-.976-1.444-2.483-1.604-3.003-1.634-1.25-.105-2.26.776-2.325.825zm2.115-2.454c.46-.557.776-1.332.776-2.106 0-.105-.015-.21-.045-.305-.72.03-1.59.48-2.11.1.1-.38-.045-.886-.06-.994.46-.557.776-1.332.776-2.106 0-.105-.015-.21-.045-.305-.72.03-1.59.48-2.11 1.09-.455.517-.79 1.282-.79 2.043 0 .11.01.22.04.32.79-.06 1.615-.515 2.125-1.13z" />
                </svg>
              </button>
            </div>

            <p className="mt-8 text-sm text-gray-500 font-medium">
              First time here?{" "}
              <button
                onClick={() => navigate("/signup")}
                className="text-[#0052CC] font-bold hover:underline ml-1"
              >
                Create an account
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
