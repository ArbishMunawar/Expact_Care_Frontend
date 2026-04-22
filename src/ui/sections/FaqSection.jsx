import React, { useEffect, useState } from "react";
import BgImage from "../../assets/images/bgImage.png";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0); 
  const [data, setData] = useState([]); 

  useEffect(() => {
    fetch("http://localhost:3000/faq")
      .then((res) => res.json())
      .then((resData) => {
        console.log(resData);
        setData(resData); 
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="w-full px-4 py-12 md:px-10">
      <div
        className="relative min-h-[600px] w-full rounded-[40px] overflow-hidden bg-cover bg-center flex flex-col lg:flex-row items-center p-8 md:p-16"
       
      >
        <div 
          className="absolute inset-0  bg-black/10 bg-cover bg-center  scale-105"
          style={{
            backgroundImage: `url(${BgImage})`,
          }}
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 w-full lg:w-1/2 text-white mb-10 lg:mb-0">
          <p className="text-sm font-bold tracking-widest uppercase mb-4">
            FAQ,S
          </p>
          <h2 className="text-[30px] md:text-[60px] font-bold leading-tight mb-6">
            Got Questions?
            <br />
            We've Got
            <br />
            Answers
          </h2>
          <p className="max-w-md text-lg text-white/90">
            Discover detailed insights and answers designed to guide you through
            every aspect of your experience with ease and clarity.
          </p>
        </div>

        <div className="relative z-10 w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl bg-gradient-to-br from-[#00A99D] to-[#0052CC] rounded-[32px] p-8 md:p-10 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-8">Do you have questions?</h3>

            <div className="space-y-2">
              {data.map((item, index) => (
                <div
                  key={item._id}
                  className="border-b border-white/20 last:border-0"
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full py-5 flex items-center justify-between text-left hover:text-white/80 transition-colors"
                  >
                    <span className="text-lg font-semibold pr-4 leading-snug">
                      {item.question}
                    </span>

                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index
                        ? "max-h-[300px] opacity-100 pb-6"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-white/80 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
