import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import SignUpImg from "../../assets/images/SignUp.png"; 
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      
      <div className="bg-white w-full max-w-[850px] rounded-[30px] md:rounded-[40px] overflow-hidden flex flex-col md:flex-row relative shadow-2xl my-auto animate-in fade-in zoom-in duration-300">
        
        <button
          onClick={onClose}
          className="absolute top-5 left-5 z-50 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-all"
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="w-full md:w-[45%] relative h-[250px] md:h-auto overflow-hidden">
          <img
            src={SignUpImg}
            alt="Family Traveling"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[85%] text-center">
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 text-white">
              <p className="font-semibold text-base md:text-lg">Welcome to the Expat Cares</p>
              <p className="text-sm opacity-90 mt-0.5">Create Account to explore</p>
              
              <div className="flex justify-center gap-1.5 mt-4">
                {[1, 2, 3, 4, 5].map((dot) => (
                  <div 
                    key={dot} 
                    className={`h-1.5 rounded-full transition-all ${dot === 3 ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`} 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[55%] p-8 md:p-10 flex flex-col justify-center bg-white">
          <div className="text-center mb-6">
            <h4 className="text-[#0052CC] font-bold text-xs uppercase tracking-[0.2em] mb-2">
              Create an account
            </h4>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#1A1A1A]">
              Let's Get Your Account Set Up
            </h2>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-[12px] font-bold text-gray-700 mb-1">
                Full name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-700 mb-1">
                Phone No <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <select className="px-2 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none">
                  <option>+91</option>
                  <option>+971</option>
                </select>
                <input
                  type="tel"
                  placeholder="Enter your contact number"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]"
                />
              </div>
            </div>

            <div className="relative">
              <label className="block text-[12px] font-bold text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-[32px] text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button className="w-full bg-[#0052CC] text-white py-3.5 rounded-full font-bold text-base shadow-lg hover:bg-[#0041a3] transition-all transform active:scale-[0.98] mt-2">
              Continue
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400 text-[11px] font-bold uppercase mb-3 tracking-wider">Sign in With</p>
            <div className="flex justify-center gap-4">
            
              <button className="p-2 rounded-full border border-gray-100 hover:bg-gray-50 shadow-sm"><img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="G" /></button>
              <button className="p-2 rounded-full border border-gray-100 hover:bg-gray-50 shadow-sm"><img src="https://www.svgrepo.com/show/511330/apple-173.svg" className="w-5 h-5" alt="A" /></button>
            </div>
            
            <p className="text-[10px] text-gray-400 mt-4 leading-tight px-4">
              By creating an account using email, Google or Apple, I agree to the <span className="text-[#0052CC] cursor-pointer">Terms & Conditions</span> and acknowledge the <span className="text-[#0052CC] cursor-pointer">Privacy Policy</span>.
            </p>

            <p className="mt-4 text-sm text-gray-500 font-medium">
              Already have an account? <button   onClick={() => navigate("/login")} className="text-[#0052CC] font-bold hover:underline ">Log in</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;