import React, { useEffect, useState } from "react";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch("http://localhost:3000/testimonials") 
      .then((res) => res.json())
      .then((resData) => {
        console.log(resData);
        setTestimonials(resData); 
      })
      .catch((err) => console.log(err));
  }, []);
  if (!testimonials.length) {
    return <div className="text-center py-20">No data found in db.json</div>;
  }

  const moveNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1,
    );
  };

  const movePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1,
    );
  };

  return (
    <div className="w-full mt-[160px] bg-gradient-to-b from-[#2EB69E] via-[#2EB69E] to-[#F9F9E0] overflow-hidden font-sans">
      
      <div className="max-w-7xl mx-auto px-4 relative">
        <h2 className="text-center text-[50px] md:text-[90px]  lg:text-[128px]  font-bold  text-gray-900">
          Testimonials
        </h2>

        <div className="relative h-[600px] md:h-[500px] w-full flex items-center justify-center">
          {testimonials.map((item, index) => {
            let positionClasses =
              "translate-x-full opacity-0 scale-75 pointer-events-none";

            if (index === currentIndex) {
              positionClasses =
                "translate-x-0 opacity-100 z-20 scale-100 shadow-2xl";
            } else if (
              index === currentIndex - 1 ||
              (currentIndex === 0 && index === testimonials.length - 1)
            ) {
              positionClasses =
                "-translate-x-[75%] md:-translate-x-[90%] opacity-40 z-10 scale-90 blur-[1px]";
            } else if (
              index === currentIndex + 1 ||
              (currentIndex === testimonials.length - 1 && index === 0)
            ) {
              positionClasses =
                "translate-x-[75%] md:translate-x-[90%] opacity-40 z-10 scale-90 blur-[1px]";
            }

            return (
              <div
                key={item._id || index}
                className={`absolute transition-all duration-700 ease-in-out flex flex-col md:flex-row bg-white rounded-[40px] w-full max-w-[750px] h-[550px] md:h-[450px] overflow-hidden ${positionClasses}`}
              >
                <button
                  onClick={movePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-black flex items-center justify-center transition-all z-30 hover:bg-black hover:text-white"
                >
                  <span className="text-xl">←</span>
                </button>

                <button
                  onClick={moveNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-md text-black flex items-center justify-center transition-all z-30 hover:bg-black hover:text-white"
                >
                  <span className="text-xl">→</span>
                </button>

                <div className="flex-1 p-8 md:p-12 flex flex-col justify-between bg-white">
                  <div>
                    <span className="text-6xl text-[#0052CC] font-serif leading-none">
                      “
                    </span>
                    <p className="text-gray-700 text-base md:text-lg font-medium leading-relaxed mt-4 italic line-clamp-6 md:line-clamp-none">
                      {item.review || "No review text available."}
                    </p>
                  </div>

                  <div className="mt-8 border-l-4 border-[#0052CC] pl-6">
                    <span className="text-4xl text-[#0052CC] font-serif leading-none block mb-2">
                      ”
                    </span>
                    <h4 className="font-bold text-xl text-gray-900">
                      - {item.patientId?.fullName || "Anonymous Patient"}
                    </h4>
                    <p className="text-gray-500 uppercase tracking-widest text-[11px] font-bold">
                      Verified Patient
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-[45%] h-64 md:h-full bg-gray-100">
                  <img
                    src={item.patientId?.profilePic}
                    alt="Patient"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x500?text=Patient";
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-12 gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === i ? "w-12 bg-[#0052CC]" : "w-2.5 bg-black/10"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
