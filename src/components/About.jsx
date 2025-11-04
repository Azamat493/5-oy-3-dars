import React from "react";
import Rectangle5 from "../assets/images/Rectangle5.png";
import Rectangle4 from "../assets/images/Rectangle4.png";
import Group2 from "../assets/images/Group2.png";

const About = () => {
  return (
    <div>
      <div className="flex flex-col lgg:flex-row items-center justify-between gap-8 md:gap-12 py-12 md:py-20 px-6 md:px-8 max-w-[1180px] mx-auto">
        <div className="relative flex-shrink-0 w-full lgg:mr-0 md:mr-[155px] mr-0 md:w-auto">
          <div className="w-full md:w-[350px] h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg mx-auto">
            <img
              src={Rectangle5}
              alt="Mountain landscape"
              className="w-full  h-full object-cover"
            />
          </div>
          <div className="absolute top-[30%] md:top-[33%] -left-0 md:left-35 w-full md:w-[350px] h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-lg mx-auto">
            <img
              src={Rectangle4}
              alt="Cabin in mountains"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <img src={Group2} alt="" />
            </div>
          </div>
        </div>

        <div className="max-w-lg mt-[105px] w-full text-center md:text-left">
          <h3 className="font-normal text-xl md:text-2xl leading-[83%] text-[#f2be22] font-family mb-2">
            о нашем походе
          </h3>
          <h2 className="font-extrabold text-2xl md:text-[32px] leading-[120%] text-[#18121e] font-family mb-6">
            Исследуйте все горные массивы мира вместе с нами
          </h2>
          <p className="mb-6 md:mb-8 font-normal text-base md:text-lg leading-[150%] text-[#18121e] font-family px-2 md:px-0">
            Его корни уходят в один фрагмент классической латыни 45 года н.э.,
            то есть более двух тысячелетий назад. Ричард МакКлинток, профессор
            латыни из колледжа Hampden-Sydney, штат Вирджиния, взял одно из
            самых странных слов в Lorem Ipsum, "consectetur" и занялся его
            поисками в классической латинской литературе.
          </p>
          <button className="font-semibold text-base leading-[125%] tracking-[0.01em] text-[#fdfdfd] font-family bg-[#1a3e3e] cursor-pointer rounded px-6 py-3 md:px-9 md:py-4 hover:bg-emerald-900 transition-colors mx-auto md:mx-0">
            Программа тура
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;