import React from "react";
import Rectangle20 from "../assets/images/Rectangle20.png";
import Rectangle21 from "../assets/images/Rectangle21.png";
import Rectangle22 from "../assets/images/Rectangle22.png";
import Rectangle24 from "../assets/images/Rectangle24.png";
import Rectangle23 from "../assets/images/Rectangle23.png";
import Rectangle25 from "../assets/images/Rectangle25.png";

const Impression = () => {
  return (
    <div>
      <div className="py-16 md:py-20 px-4 md:px-8 max-w-[1180px] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h3 className="font-normal text-xl md:text-2xl leading-[83%] text-[#f2be22] font-family mb-2">
            фото-отчет
          </h3>
          <h2 className="font-extrabold text-2xl md:text-[32px] leading-[120%] text-center text-[#18121e] font-family">
            Делимся впечатлениями
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div className="xl:col-span-2 lg:col-span-3 sm:col-span-2 col-span-1 overflow-hidden rounded-lg relative group">
            <img
              src={Rectangle20}
              alt=""
              className="w-full h-full object-cover aspect-[2/1] transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <div className="overflow-hidden rounded-lg relative group">
            <img
              src={Rectangle21}
              alt=""
              className="w-full sm:h-full h-[250px] object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <div className="overflow-hidden rounded-lg relative group">
            <img
              src={Rectangle22}
              alt=""
              className="w-full sm:h-full h-[250px] object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <div className="overflow-hidden rounded-lg relative group">
            <img
              src={Rectangle24}
              alt=""
              className="w-full sm:h-full h-[250px] object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <div className="overflow-hidden lg:hidden block rounded-lg relative group">
            <img
              src={Rectangle25}
              alt=""
              className="w-full sm:h-full h-[250px] object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
          <div className="xl:col-span-2 lg:col-span-3 sm:col-span-2 col-span-1 overflow-hidden rounded-lg relative group">
            <img
              src={Rectangle23}
              alt=""
              className="w-full h-full object-cover aspect-[2/1] transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          <div className="overflow-hidden xl:block hidden rounded-lg relative group">
            <img
              src={Rectangle25}
              alt=""
              className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        </div>
        <img
          src={Rectangle25}
          alt=""
          className="w-full xl:hidden lg:block hidden h-[250px] mt-4 object-cover rounded-lg mx-auto aspect-square transition-transform duration-500 group-hover:scale-110"
        />
        <div className="mt-10 md:mt-12 text-center">
          <button className="font-semibold text-base bg-[#1a3e3e] leading-[125%] tracking-[0.01em] text-[#fdfdfd] font-family rounded px-6 py-3 md:px-9 md:py-4 cursor-pointer hover:bg-emerald-900 transition-colors w-full sm:w-auto">
            How pinterest
          </button>
        </div>
      </div>
    </div>
  );
};

export default Impression;
