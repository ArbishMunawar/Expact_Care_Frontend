import React from "react";
import Images from "../../assets/images/images.png";
import Group from "../../assets/images/Group.png";
import handHoldingTransaction from "../../assets/images/handHoldingTransaction.png";
import SmilingDr from "../../assets/images/SmilingDr.png";

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-b relative from-[#00A99D] to-[#0457B4] w-full h-auto p-8  text-white overflow-x-hidden">
      <div className="absolute top-[0%] right-[0%] w-[200px] h-[200px] rounded-full bg-[#0457B4] opacity-90 blur-[80px]" />
      <div className="absolute top-[5%] right-[40%] w-[300px] h-[300px] rounded-full bg-[#0457B4] opacity-90 blur-[80px]" />

      <div className="relative z-10">
        <h1 className="text-center text-[24px] md:text-[45px] lg:text-[70px] font-semibold leading-tight">
          Dubai pride. By <br /> your side.
        </h1>

        <div className="relative pt-10 md:pt-16 flex items-center justify-center w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] mx-auto">
          <img
            src={Group}
            alt="background"
            className="w-full h-auto object-contain opacity-80"
          />
          <img
            src={Images}
            alt="main content"
            className="absolute z-10 w-[70%] h-auto object-contain mt-20"
          />
        </div>
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 items-stretch max-w-6xl mx-auto mt-18 md:mt-22">

          <div className="bg-[#3A80EC] p-6 rounded-[16px] h-full flex flex-col shadow-xl">
            <h1 className="text-center font-bold text-[25px] md:text-[32px] lg:text-[45px] leading-tight">
              Is my prescription
            </h1>
            <img
              src={handHoldingTransaction}
              alt=""
              className="mx-auto my-4 w-16 md:w-24"
            />
            <h1 className="text-center font-bold text-[25px] md:text-[32px] lg:text-[45px] text-[#C3EBE5] pb-4">
              legal here?
            </h1>
            <p className="text-[18px] md:text-[20px] font-normal text-center px-4 flex-grow">
              Healthcare laws in the UAE are strict. Some common painkillers,
              anxiety medications, and ADHD treatments that are legal back home
              may be controlled or restricted in Dubai.
            </p>
          </div>

          <div className="bg-[#3A80EC] p-6 pb-0 rounded-[16px] h-full flex flex-col shadow-xl overflow-hidden">
            <h1 className="text-center font-bold text-[25px] md:text-[32px] lg:text-[45px] leading-tight mb-6">
              Don’t guess. <br className="hidden md:block" /> Know for sure.
            </h1>

            <p className="text-[18px] md:text-[20px] font-normal text-center px-4 mb-4 flex-grow">
              We translate complex UAE medication regulations into clear
              guidance—so you can travel, live, and refill prescriptions safely
              and legally.
            </p>

            <img
              src={SmilingDr}
              alt="Doctor"
              className="mx-auto mt-auto max-h-[250px] md:max-h-[300px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
