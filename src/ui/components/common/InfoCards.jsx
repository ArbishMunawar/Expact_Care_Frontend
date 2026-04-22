import React from "react";
import Medicine from "../../../assets/images/Medicine.png";
import ProfessionalMan from "../../../assets/images/professionalMan.png";

const InfoCards = () => {
  const cardData = [
    {
      title: "Upload or ask about",
      subtitle: "your medication",
      image: Medicine,
    },
    {
      title: "Reviewed by licensed",
      subtitle: "pharmacists",
      image: ProfessionalMan,
    },
  ];

  return (
    <div className="flex flex-col items-center py-12  mt-[-70px] relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="relative bg-[#F9F9E0] rounded-[32px] p-4 h-[400px] flex flex-col overflow-hidden shadow-sm"
          >
            <div className="relative z-10">
              <h3 className="text-[18px] md:text-[30px] font-bold text-[#1a1a1a] leading-tight">
                {card.title}
              </h3>
              <p className="text-xl text-[#7a869a] font-light">
                {card.subtitle}
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 flex justify-center items-end h-full pointer-events-none">
              <img
                src={card.image}
                alt={card.title}
                className="w-[85%] md:w-[60%] h-auto object-contain align-bottom"
              />
            </div>

            <button className="absolute bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 bg-[#0052CC] text-white px-8 py-3 rounded-full text-sm font-semibol  z-20 whitespace-nowrap">
              Learn More
            </button>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-[#5e6c84] text-[16px] max-w-lg leading-relaxed">
        We make medication changes simple, secure, and clinically reviewed —
        wherever you are in the world.
      </p>
    </div>
  );
};

export default InfoCards;
