import React from "react";
import { Link } from "react-router-dom";
import Arrow from '../../../assets/icons/Arrow'

//   title = "Default Title",
//   image = "",
//   bgColor = "bg-[#C6EBE7]",
//   showArrow = true
// }) => {
//   return (
//       <div className={`relative flex items-center justify-between flex-1 px-4  ${bgColor} rounded-[2rem] `}>

//         <h2 className="text-[20px] md:text-[16px] lg:text-[20px] font-bold text-gray-900 pr-2">
//           {title}
//         </h2>

//         <div className="flex items-center  px-2 w-full h-[15vh] max-h-[100px]">
//           {image && (
//             <div className=" h-full aspect-square flex-shrink min-w-0">
//               <img
//                 src={image}
//                 alt={title}
//                 className="h-full w-auto object-contain drop-shadow-md"
//               />
//             </div>
//           )}

//           {showArrow && (
//             <div className="text-[#0457B4]">
//                 <Arrow/>
//             </div>
//           )}
//         </div>
//       </div>
//     // </Link>
//   );
// };

const HandleCard = ({
  title = "Default Title",
  image = "",
  bgColor = "bg-[#C6EBE7]",
  showArrow = true
}) => {
  return (
    <div className={`relative flex items-center justify-between w-full px-6 py-2 ${bgColor} rounded-[2rem] shadow-sm`}>

      <h2 className="text-[18px] font-bold text-[#002D58] leading-tight flex-1">
        {title}
      </h2>

      <div className="flex items-center shrink-0 h-[12vh] max-h-[80px]">
        {image && (
          <div className="h-full py-2">
            <img
              src={image}
              alt={title}
              className="h-full w-auto object-contain drop-shadow-lg"
            />
          </div>
        )}

        {showArrow && (
          <div className="text-[#0457B4] shrink-0">
              <Arrow />
          </div>
        )}
      </div>
    </div>
  );
};
export default HandleCard;
