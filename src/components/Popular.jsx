import React from "react";
import phonePhoto from "../assets/images/phonePhoto.png";
import phonePhoto1 from "../assets/images/phonePhoto1.png";
import phonePhoto2 from "../assets/images/phonePhoto2.png";

const Popular = () => {
  return (
    <div>
      <div className="py-16 md:py-20 px-4 md:px-8 max-w-[1180px] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h3 className="font-normal text-xl md:text-2xl leading-[83%] text-[#f2be22] font-family mb-2">
            по версии отдыхающих
          </h3>
          <h2 className="font-extrabold text-2xl md:text-[32px] leading-[120%] text-center text-[#18121e] font-family">
            Популярные направления
          </h2>
        </div>

        <div className="flex xl:flex-nowrap flex-wrap justify-center gap-4 md:gap-6 lg:gap-4">
          <div className="w-[380px] h-[500px] rounded-2xl bg-white relative group cursor-pointer mx-auto sm:mx-0">
            <img
              src={phonePhoto}
              alt="Озеро возле гор"
              className="w-full h-full object-cover rounded-[32px]"
            />
            <div className="absolute top-[8%] md:top-[10%] right-3 md:right-0 bg-[rgba(253,253,253,0.4)] backdrop-blur-[4px] rounded px-2 py-1 font-bold text-sm leading-[129%] text-[#1a3e3e] font-family flex items-center gap-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 17.27L16.15 19.78C16.91 20.24 17.84 19.56 17.64 18.7L16.54 13.98L20.21 10.8C20.88 10.22 20.52 9.12 19.64 9.04999L14.81 8.64L12.92 4.17999C12.58 3.36999 11.42 3.36999 11.08 4.17999L9.19 8.62999L4.36 9.03999C3.48 9.10999 3.12 10.21 3.79 10.79L7.46 13.97L6.36 18.69C6.16 19.55 7.09 20.23 7.85 19.77L12 17.27Z"
                  fill="#F2BE22"
                />
              </svg>
              4.9
            </div>
            <div className="absolute inset-x-0 bottom-0 rounded-[0_0_32px_32px] backdrop-blur-[6px] bg-[rgba(255,255,255,0.2)] p-[16px_30px] text-white">
              <div className="flex flex-col md:flex-row mb-2 justify-between items-start md:items-center gap-3">
                <div>
                  <h4 className="font-bold text-xl md:text-2xl leading-[120%] text-[#fdfdfd] font-family">
                    Озеро возле гор
                  </h4>
                  <p className="font-normal text-sm leading-[129%] text-[#fdfdfd] font-family">
                    романтическое приключение
                  </p>
                </div>
                <div className="flex rounded px-3 py-1 md:px-4 md:py-2 bg-[rgba(255,255,255,0.3)]">
                  <span className="font-bold text-lg md:text-xl leading-[120%] text-[#fdfdfd] font-family">
                    480 $
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[380px] h-[500px] rounded-2xl bg-white relative group cursor-pointer mx-auto sm:mx-0">
            <img
              src={phonePhoto1}
              alt="Ночь в горах"
              className="w-full h-full object-cover rounded-[32px]"
            />
            <div className="absolute top-[8%] md:top-[10%] right-3 md:right-0 bg-[rgba(253,253,253,0.4)] backdrop-blur-[4px] rounded px-2 py-1 font-bold text-sm leading-[129%] text-[#1a3e3e] font-family flex items-center gap-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 17.27L16.15 19.78C16.91 20.24 17.84 19.56 17.64 18.7L16.54 13.98L20.21 10.8C20.88 10.22 20.52 9.12 19.64 9.04999L14.81 8.64L12.92 4.17999C12.58 3.36999 11.42 3.36999 11.08 4.17999L9.19 8.62999L4.36 9.03999C3.48 9.10999 3.12 10.21 3.79 10.79L7.46 13.97L6.36 18.69C6.16 19.55 7.09 20.23 7.85 19.77L12 17.27Z"
                  fill="#F2BE22"
                />
              </svg>
              4.5
            </div>
            <div className="absolute inset-x-0 bottom-0 rounded-[0_0_32px_32px] backdrop-blur-[6px] bg-[rgba(255,255,255,0.2)] p-[16px_30px] text-white">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                  <h4 className="font-bold text-xl md:text-2xl leading-[120%] text-[#fdfdfd] font-family">
                    Ночь в горах
                  </h4>
                  <p className="font-normal text-sm leading-[129%] text-[#fdfdfd] font-family">
                    в компании друзей
                  </p>
                </div>
                <div className="flex rounded px-3 py-1 md:px-4 md:py-2 bg-[rgba(255,255,255,0.3)]">
                  <span className="font-bold text-lg md:text-xl leading-[120%] text-[#fdfdfd] font-family">
                    500 $
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[380px] h-[500px] rounded-2xl bg-white relative group cursor-pointer mx-auto sm:mx-0">
            <img
              src={phonePhoto2}
              alt="Йога в горах"
              className="w-full h-full object-cover rounded-[32px]"
            />
            <div className="absolute top-[8%] md:top-[10%] right-3 md:right-0 bg-[rgba(253,253,253,0.4)] backdrop-blur-[4px] rounded px-2 py-1 font-bold text-sm leading-[129%] text-[#1a3e3e] font-family flex items-center gap-1">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 17.27L16.15 19.78C16.91 20.24 17.84 19.56 17.64 18.7L16.54 13.98L20.21 10.8C20.88 10.22 20.52 9.12 19.64 9.04999L14.81 8.64L12.92 4.17999C12.58 3.36999 11.42 3.36999 11.08 4.17999L9.19 8.62999L4.36 9.03999C3.48 9.10999 3.12 10.21 3.79 10.79L7.46 13.97L6.36 18.69C6.16 19.55 7.09 20.23 7.85 19.77L12 17.27Z"
                  fill="#F2BE22"
                />
              </svg>
              5.0
            </div>
            <div className="absolute inset-x-0 bottom-0 rounded-[0_0_32px_32px] backdrop-blur-[6px] bg-[rgba(255,255,255,0.2)] p-[16px_30px] text-white">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                <div>
                  <h4 className="font-bold text-xl md:text-2xl leading-[120%] text-[#fdfdfd] font-family">
                    Йога в горах
                  </h4>
                  <p className="font-normal text-sm leading-[129%] text-[#fdfdfd] font-family">
                    для тех, кто заботится о себе
                  </p>
                </div>
                <div className="flex rounded px-3 py-1 md:px-4 md:py-2 bg-[rgba(255,255,255,0.3)]">
                  <span className="font-bold text-lg md:text-xl leading-[120%] text-[#fdfdfd] font-family">
                    230 $
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <button className="bg-[#1a3e3e] font-semibold text-base leading-[125%] tracking-[0.01em] text-[#fdfdfd] font-family rounded px-6 py-3 md:px-9 md:py-4 cursor-pointer hover:bg-emerald-900 transition-colors w-full sm:w-auto">
            Рейтинг направлений
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popular;
