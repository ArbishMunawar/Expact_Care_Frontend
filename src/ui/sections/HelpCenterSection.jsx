import React from "react";
import Image1 from '../../assets/images/image5.png'
import Image2 from '../../assets/images/image2.png'
import Image3 from '../../assets/images/image3.png'
import Image4 from '../../assets/images/image1.png'
import SearchIcon from '../../assets/icons/SearchIcon.jsx'

const HelpCenterSection = () => {
  const helpCategories = [
    {
      id: 1,
      title: "The Basic",
      imgUrl: Image1,
    },
    {
      id: 2,
      title: "My Account",
      imgUrl: Image2,
    },
    {
      id: 3,
      title: "Medical Care",
      imgUrl: Image3,
    },
    {
      id: 4,
      title: "Privacy security",
      imgUrl: Image4,
    },
  ];

  return (
    <div className="w-full py-16 md:py-24 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-[128px] font-bold mb-4 tracking-tight text-[#0A1A44]">
          Help Center
        </h1>
        <p className="text-gray-500 text-base md:text-[24px]">
          Everything you need to know, all in one place.
        </p>

        <div className="max-w-2xl flex  mx-auto mt-12 mb-20 relative text-black">
          <input
            type="search"
            placeholder="How can we help you"
            className="w-full pb-4 text-base border-b-2 border-black placeholder-gray-400 "
          />
       <SearchIcon className=""/>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {helpCategories.map((item) => (
            <a
              key={item.id}
              href={item.link}
              className="group flex flex-col items-center text-center cursor-pointer transition-all"
            >
              <div className="relative w-full aspect-square bg-gray-100 rounded-[32px] overflow-hidden shadow-md group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0A1A44] transition-colors">
                {item.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpCenterSection;