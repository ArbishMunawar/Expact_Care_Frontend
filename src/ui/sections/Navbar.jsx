import React, { useState } from "react";
import Logo from "../../assets/images/Logo.png";
import Hamburg from "../../assets/icons/Hamburg";
import User from "../../assets/icons/User";
import HandleCard from "../components/common/HandleCard";
import Shield from "../../assets/images/Shield.png";
import submitDocument from "../../assets/images/submitDocument.png";
import { useNavigate } from "react-router-dom";
import videoicon from "../../assets/images/videoicon.png";
import LoginPage from "../pages/LoginPage";
const Navbar = () => {
  const navigate = useNavigate();
  return (
   
    <div className="bg-white px-2 lg:px-[40px] py-[28px] rounded-t-[3rem] -mt-[40px] relative z-10">
      <div>
        <div class="flex justify-between items-center space-x-2">
          <div class="flex items-center">
            <img
              src={Logo}
              alt="Expat Cares"
              class="h-8 md:h-full object-contain"
            />
          </div>

          <div className="flex gap-[20px]">
            <div className="flex gap-2 items-center justify-center rounded-full shadow-md px-6 py-3 font-semibold text-[12px] md:text-[14px] lg:text-[16px]">
              <User />
              <button onClick={() => navigate("/login")}>Login</button>
             
            </div>
            <div>
              <Hamburg />
            </div>
          </div>
        </div>

        <div className="pl-4 py-[20px]">
          <p className="text-[#0457B4] font-semibold text-[20px] md:text-[40px] lg:text-[64px]">
            Enjoy Dubai.
          </p>
          <p className=" font-semibold text-[20px] md:text-[40px] lg:text-[64px]">
            We'll Handle The Meds!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          <HandleCard
            title="Pre‑Travel Check"
            image={Shield }
            bgColor="bg-[#C3EBE5]"
          />
          <HandleCard
            title="Video Consultation"
            image={submitDocument }
            bgColor="bg-[#FFF4B5]"
          />
          <HandleCard
            title="Documentation Support"
            image={videoicon }
            bgColor="bg-[#C4DAEA]"
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
