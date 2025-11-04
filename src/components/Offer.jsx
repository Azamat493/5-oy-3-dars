import React from "react";
import Group16 from "../assets/images/Group16.png";
import Group17 from "../assets/images/Group17.png";
import Group18 from "../assets/images/Group18.png";
import Rectangle8 from "../assets/images/Rectangle8.png";
import Rectangle9 from "../assets/images/Rectangle9.png";
import Rectangle10 from "../assets/images/Rectangle10.png";
import Rectangle11 from "../assets/images/Rectangle11.png";

const Offer = () => {
  return (
    <div>
      <div className="py-12 md:py-20 mt-12 md:mt-[90px] px-4 md:px-8 bg-[#f3f5f4]">
        <div className="flex flex-col lg:flex-row items-center lg:items-start sm:px-6 px-2 max-w-[1180px] mx-auto gap-8 md:gap-16">
          <div className="max-w-full md:max-w-[580px] w-full">
            <h3 className="font-normal text-xl md:text-2xl leading-[83%] text-[#f2be22] font-family mb-2 text-center md:text-left">
              наше предложение
            </h3>
            <h2 className="font-extrabold text-2xl md:text-[32px] leading-[120%] text-[#18121e] font-family mb-6 md:mb-8 text-center md:text-left px-2 md:px-0">
              Лучшие программы для тебя
            </h2>
            <p className="font-normal text-base md:text-lg leading-[150%] text-[#18121e] font-family mb-8 md:mb-10 text-center md:text-left px-2 md:px-0">
              Его корни уходят в один фрагмент классической латыни 45 года н.э.,
              то есть более двух тысячелетий назад. Ричард МакКлинток, профессор
              латыни из колледжа.
            </p>

            <div className="space-y-5 md:space-y-6 mb-8 px-2 md:px-0">
              <div className="flex items-start gap-3 md:gap-4">
                <img src={Group16} alt="" className="w-10 h-10" />
                <div>
                  <h4 className="font-bold text-base md:text-lg leading-[111%] tracking-[0.01em] text-[#18121e] font-family mb-1">
                    Опытный гид
                  </h4>
                  <p className="font-normal text-sm leading-[143%] text-black font-family">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 md:gap-4">
                <img src={Group17} alt="" className="w-10 h-10" />
                <div>
                  <h4 className="font-bold text-base md:text-lg leading-[111%] tracking-[0.01em] text-[#18121e] font-family mb-1">
                    Безопасный поход
                  </h4>
                  <p className="font-normal text-sm leading-[143%] text-black font-family">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 md:gap-4">
                <img src={Group18} alt="" className="w-10 h-10" />
                <div>
                  <h4 className="font-bold text-base md:text-lg leading-[111%] tracking-[0.01em] text-[#18121e] font-family mb-1">
                    Лояльные цены
                  </h4>
                  <p className="font-normal text-sm leading-[143%] text-black font-family">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:block">
              <button className="font-semibold text-base leading-[125%] tracking-[0.01em] bg-[#1a3e3e] cursor-pointer text-[#fdfdfd] font-family px-6 py-3 md:px-9 md:py-4 rounded-[4px] hover:bg-emerald-900 transition-colors w-full md:w-auto">
                Стоимость программ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-8 md:mt-[40px] flex-shrink-0 w-full max-w-[510px] mx-auto md:mx-0">
            <div className="w-full aspect-square max-w-[250px] mx-auto rounded-2xl">
              <img
                src={Rectangle8}
                alt="Turquoise water"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="w-full aspect-square max-w-[250px] mx-auto rounded-2xl">
              <img
                src={Rectangle9}
                alt="Turquoise water"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="w-full aspect-square max-w-[250px] mx-auto rounded-2xl">
              <img
                src={Rectangle10}
                alt="Turquoise water"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="w-full aspect-square max-w-[250px] mx-auto rounded-2xl">
              <img
                src={Rectangle11}
                alt="Turquoise water"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
