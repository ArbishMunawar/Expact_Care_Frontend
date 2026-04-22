import React from "react";
import Vector6 from "../../assets/images/Vector6.png";
import FemaleDr from "../../assets/images/femaleDr.png";
// import InfoCards from "../components/common/InfoCards";
import InfoCards from '../components/common/InfoCards'
const HowItWorksSection = () => {
  return (
    <div className="bg-gradient-to-b relative from-[#C4DAEA] to-[#FFF0A6] w-full h-auto py-16 px-8 text-center overflow-hidden">
      <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">
        How it Works
      </h1>

      <div className="relative flex flex-col items-center justify-center w-full max-w-4xl mx-auto min-h-[400px]">
        <img
          src={Vector6}
          alt="background curve"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[900px] h-auto object-contain opacity-60 z-0"
        />

        <div className="relative z-10 w-[280px] md:w-[350px] lg:w-[400px]">
          <img
            src={FemaleDr}
            alt="female doctor"
            className="w-full h-auto object-contain"
          />

          <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4"></div>
        </div>

        <div className="absolute bottom-14 md:bottom-10 left-1/2 -translate-x-1/2 flex justify-center gap-3 w-max z-20">
          <button className="bg-[#0052CC] text-white text-[10px] md:text-[14px] px-4 py-2 md:px-6 md:py-3 rounded-full whitespace-nowrap shadow-lg">
            Speak To Doctor
          </button>

          <button className="bg-white/20 backdrop-blur-md border border-white/40 text-white text-[10px] md:text-[14px] px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold whitespace-nowrap shadow-lg">
            Check Medication
          </button>
        </div>
      </div>
        <InfoCards/>
    </div>
  );
};

export default HowItWorksSection;
