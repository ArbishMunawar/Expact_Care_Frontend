import React from "react";
import WhiteCharacter from "../../assets/images/whiteCharacter.png";
import Pharmacist from "../../assets/images/pharmacist.png";
import Cutekey from "../../assets/images/cutekey.png";

const TrustedCareSection = () => {
  const cards = [
    {
      type: "wide",
      title: "International standards",
      description:
        "Our guidance follows globally recognized pharmaceutical and patient-safety standards, adapted to UAE regulations.",
      image: WhiteCharacter,
    },
    {
      type: "square",
      title: "Licensed pharmacists",
      description:
        "All advice is provided by pharmacists licensed by the Dubai Health Authority",
      image: Pharmacist,
    },
    {
      type: "square",
      title: "Multilingual support",
      description:
        "Clear guidance in the language you're most comfortable with.",
      image: Cutekey,
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-[#89C5FD] to-[#BCF5F9] py-16 px-6 md:px-10 lg:px-20 text-white font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="text-[24px] md:text-[32px] lg:text-[50px] font-semibold text-center mb-12 max-w-2xl leading-tight">
          Trusted care, wherever you’re from
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {cards
            .filter((card) => card.type === "wide")
            .map((card, index) => (
              <div
                key={index}
                className="col-span-1 md:col-span-2 bg-[#69B3FF] p-8 md:p-12 rounded-[32px] flex flex-col md:flex-row items-center justify-between shadow-lg gap-8"
              >
                <h3 className="text-center md:text-left flex justify-center md:justify-start items-center text-[28px] md:text-[36px] lg:text-[42px] font-bold leading-tight w-full md:w-[30%]">
                  {card.title}
                </h3>

                <div className="w-full md:w-[40%] flex justify-center">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-[70%] md:w-full h-auto object-contain"
                  />
                </div>

                <p className="text-[14px] md:text-[16px] leading-relaxed opacity-90 w-full md:w-[25%] ">
                  {card.description}
                </p>
              </div>
            ))}

          {cards
            .filter((card) => card.type === "square")
            .map((card, index) => (
              <div
                key={index}
                className="bg-[#69B3FF] p-10 rounded-[32px] flex flex-col items-center text-center shadow-lg min-h-[480px]"
              >
                <h3 className="text-[28px] md:text-[36px] font-bold leading-tight mb-6">
                  {card.title}
                </h3>

                <div className="flex-grow flex items-center justify-center w-full">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-[60%] md:w-[70%] max-w-[220px] h-auto object-contain"
                  />
                </div>

                <p className="text-[14px] md:text-[16px] leading-relaxed opacity-90 mt-8 max-w-[300px]">
                  {card.description}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedCareSection;
