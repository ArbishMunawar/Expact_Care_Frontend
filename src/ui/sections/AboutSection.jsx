import React from "react";
import About from "../../assets/images/About.png";
import BlueIcon from "../../assets/images/BlueIcon.png";
const AboutSection = () => {
  return (
    <div className="py-[60px] px-4">
      <p className="text-[14px] md:text-[16px] font-bold text-center">
        About Expat Cares
      </p>
      <h1 className="text-[20px] font-bold md:text-[32px] lg:text-[50px] text-center pb-6">
        Dubai Health. Decoded.
      </h1>

      <div className="relative flex justify-center max-w-[900px] mx-auto mb-10">
        <img src={About} alt="About" className="rounded-[2rem] w-full h-auto" />

        <div className="absolute left-[-10px] md:left-[-75px]  top-[15%] flex flex-col gap-3">
          <div className="bg-[#C3EBE5] px-3 py-2 md:px-5 md:py-3 rounded-lg shadow-md flex items-center gap-3 min-w-[140px] md:min-w-[200px]">
            <span className="font-bold text-black text-[12px] md:text-[16px]">
              30+
            </span>
            <span className="text-[#0457B4] text-[10px] md:text-[14px] font-semibold">
              Nationalities served
            </span>
          </div>

          <div className="bg-[#C3EBE5] px-3 py-2 md:px-5 md:py-3 rounded-lg shadow-md flex items-center gap-3 min-w-[140px] md:min-w-[200px]">
            <span className="font-bold text-black text-[12px] md:text-[16px]">
              24 hrs
            </span>
            <span className="text-[#0457B4] text-[10px] md:text-[14px] font-semibold">
              Average guidance
            </span>
          </div>
        </div>

        <div className="absolute right-[-15px] md:right-[-20px] lg:right-[-40px] top-[25%]">
          <div className="bg-[#C3EBE5] p-3 md:p-5 rounded-2xl shadow-md flex flex-col items-center justify-center text-center w-[100px] md:w-[150px] gap-2">
            <img
              src={BlueIcon}
              alt="icon"
              className="w-8 h-8 md:w-12 md:h-12 object-contain"
            />

            <span className="font-bold text-black text-[14px] md:text-[18px] leading-tight">
              12+ Clients
            </span>
          </div>
        </div>
      </div>

      <h1 className="text-[#0457B4] font-semibold text-[20px] md:text-[32px] text-center lg:text-[50px]">
        Your Health, Verified.
      </h1>
      <p className="text-center text-[12px] md:text-[16px] px-[5%] md:px-[20%] font-semibold">
        We provide the{" "}
        <span className="text-[#0457B4]">DHA-licensed expertise</span> you need
        to land safely.
      </p>

      <button className="block mx-auto mt-6 bg-[#0457B4] text-white text-[14px] px-8 py-3 rounded-full hover:shadow-lg transition-all">
        Learn More
      </button>
    </div>
  );
};

export default AboutSection;
