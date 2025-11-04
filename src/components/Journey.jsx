import React from "react";
import Rectangle19 from "../assets/images/Rectangle19.png";
import Rectangle191 from "../assets/images/Rectangle191.png";
import Rectangle192 from "../assets/images/Rectangle192.png";
import Rectangle193 from "../assets/images/Rectangle193.png";

const Journey = () => {
  return (
    <div className="bg-[#f3f5f4]">
      <div className="py-16 md:py-20 px-4 max-w-[1180px] mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h3 className="font-normal text-xl md:text-2xl leading-[83%] text-[#f2be22] font-family mb-2">
            делимся впечатлениями
          </h3>
          <h2 className="font-extrabold text-2xl md:text-[32px] leading-[120%] text-center text-[#18121e] font-family">
            Блог о путешествиях
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl w-full shadow-lg p-[12px_8px_8px_8px] md:p-[16px_10px_10px_10px] group hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row">
              <img
                src={Rectangle19}
                alt="Красивая Италия"
                className="w-full md:w-[240px] h-[200px] md:h-auto object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
              />
              <div className="p-4 md:p-6 flex flex-col justify-between">
                <div>
                  <h3
                    className="font-bold text-xl md:text-2xl cursor-pointer leading-[133%] text-[#18121e] font-family mb-2
                      hover:underline hover:decoration-[#1a3e3e] hover:text-[#1a3e3e] hover:decoration-skip-ink-none hover:font-bold transition-all duration-300"
                  >
                    Красивая Италия, какая она в реальности?
                  </h3>
                  <p className="font-normal text-sm leading-[143%] text-[#18121e] font-family mb-4">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-2 md:mt-0">
                  <span className="font-bold text-sm leading-[143%] text-[#f2be22] font-family">
                    01/04/2023
                  </span>
                  <button
                    className="relative font-bold text-sm leading-[143%] text-[#1a3e3e] cursor-pointer font-family transition-all duration-300
                      after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1a3e3e]
                      hover:after:w-full after:transition-all after:duration-300"
                  >
                    читать статью
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl w-full shadow-lg p-[12px_8px_8px_8px] md:p-[16px_10px_10px_10px] group hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row">
              <img
                src={Rectangle191}
                alt="Долой сомнения!"
                className="w-full md:w-[240px] h-[200px] md:h-auto object-cover"
              />
              <div className="p-4 md:p-6 flex flex-col justify-between">
                <div>
                  <h3
                    className="font-bold text-xl md:text-2xl cursor-pointer leading-[133%] text-[#18121e] font-family mb-2
                      hover:underline hover:decoration-[#1a3e3e] hover:text-[#1a3e3e] hover:decoration-skip-ink-none hover:font-bold transition-all duration-300"
                  >
                    Долой сомнения! Весь мир открыт для вас!
                  </h3>
                  <p className="font-normal text-sm leading-[143%] text-[#18121e] font-family mb-4">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-2 md:mt-0">
                  <span className="font-bold text-sm leading-[143%] text-[#f2be22] font-family">
                    01/04/2023
                  </span>
                  <button
                    className="relative font-bold text-sm leading-[143%] text-[#1a3e3e] cursor-pointer font-family transition-all duration-300
                      after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1a3e3e]
                      hover:after:w-full after:transition-all after:duration-300"
                  >
                    читать статью
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl w-full shadow-lg p-[12px_8px_8px_8px] md:p-[16px_10px_10px_10px] group hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row">
              <img
                src={Rectangle192}
                alt="Подготовка к путешествию"
                className="w-full md:w-[240px] h-[200px] md:h-auto object-cover rounded-[6px]"
              />
              <div className="p-4 md:p-6 flex flex-col justify-between">
                <div>
                  <h3
                    className="font-bold text-xl md:text-2xl cursor-pointer leading-[133%] text-[#18121e] font-family mb-2
                      hover:underline hover:decoration-[#1a3e3e] hover:text-[#1a3e3e] hover:decoration-skip-ink-none hover:font-bold transition-all duration-300"
                  >
                    Как подготовиться к путешествию в одиночку?
                  </h3>
                  <p className="font-normal text-sm leading-[143%] text-[#18121e] font-family mb-4">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-2 md:mt-0">
                  <span className="font-bold text-sm leading-[143%] text-[#f2be22] font-family">
                    01/04/2023
                  </span>
                  <button
                    className="relative font-bold text-sm leading-[143%] text-[#1a3e3e] cursor-pointer font-family transition-all duration-300
                      after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1a3e3e]
                      hover:after:w-full after:transition-all after:duration-300"
                  >
                    читать статью
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl w-full shadow-lg p-[12px_8px_8px_8px] md:p-[16px_10px_10px_10px] group hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row">
              <img
                src={Rectangle193}
                alt="Индия"
                className="w-full md:w-[240px] h-[200px] md:h-auto object-cover"
              />
              <div className="p-4 md:p-6 flex flex-col justify-between">
                <div>
                  <h3
                    className="font-bold text-xl md:text-2xl cursor-pointer leading-[133%] text-[#18121e] font-family mb-2
                      hover:underline hover:decoration-[#1a3e3e] hover:text-[#1a3e3e] hover:decoration-skip-ink-none hover:font-bold transition-all duration-300"
                  >
                    Индия ... летим?
                  </h3>
                  <p className="font-normal text-sm leading-[143%] text-[#18121e] font-family mb-4">
                    Для современного мира базовый вектор развития предполагает
                    независимые способы реализации соответствующих условий
                    активизации.
                  </p>
                </div>
                <div className="flex justify-between items-center mt-2 md:mt-0">
                  <span className="font-bold text-sm leading-[143%] text-[#f2be22] font-family">
                    01/04/2023
                  </span>
                  <button
                    className="relative font-bold text-sm leading-[143%] text-[#1a3e3e] cursor-pointer font-family transition-all duration-300
                      after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1a3e3e]
                      hover:after:w-full after:transition-all after:duration-300"
                  >
                    читать статью
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <button className="font-semibold bg-[#1a3e3e] text-base leading-[125%] tracking-[0.01em] text-[#fdfdfd] rounded px-6 py-3 md:px-9 md:py-4 cursor-pointer font-family hover:bg-emerald-900 transition-colors w-full md:w-auto">
            Другие материалы
          </button>
        </div>
      </div>
    </div>
  );
};

export default Journey;
