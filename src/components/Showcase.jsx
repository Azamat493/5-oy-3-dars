import React, { useState } from "react";
import Rectangle from "../assets/images/Rectangle.png";

const Showcase = () => {
  const [location, setLocation] = useState("");
  const [participants, setParticipants] = useState("");

  const locationOptions = ["Альпийские горы", "Кавказ", "Гималаи"];
  const participantsOptions = [
    "1 человек",
    "2 человека",
    "3 человека",
    "4 и более",
  ];

  const CustomSelect = ({ options, value, setValue, placeholder }) => {
    const [open, setOpen] = useState(false);

    return (
      <div className="relative w-full">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-full px-4 py-3 text-white cursor-pointer rounded-lg flex justify-between items-center border border-white focus:outline-none"
        >
          {value || placeholder}
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {open && (
          <ul className="absolute top-full left-0 w-full mt-1 rounded-lg bg-black/80 z-50 shadow-lg">
            {options.map((opt) => (
              <li
                key={opt}
                className="px-4 py-3 cursor-pointer text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
                onClick={() => {
                  setValue(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div
      className="relative h-[985px] bg-cover bg-center mt-[-110px] bg-no-repeat"
      style={{ backgroundImage: `url(${Rectangle})` }}
    >
      <div className="max-w-[1180px] px-6 py-4 mx-auto flex flex-col justify-end text-start h-[800px]">
        <h1 className="font-bold md:text-[50px] sm:text-[40px] smm:text-[30px] text-[23px] leading-[150%] tracking-[0.02em] text-[#fdfdfd] font-family">
          НАСЛАДИСЬ ПРОГУЛКОЙ В ГОРАХ
          <br /> С КОМАНДОЙ ЕДИНОМЫШЛЕННИКОВ
        </h1>

        <div className="w-full max-w-[1180px] bg-white/20 rounded-lg p-6 mt-8 backdrop-blur-[6px]">
          <div className="flex flex-col mdd:flex-row gap-4">
            <div className="flex-1">
              <CustomSelect
                options={locationOptions}
                value={location}
                setValue={setLocation}
                placeholder="Локация для тура"
              />
              <div className="font-normal mt-2 ml-2 text-sm text-white">
                выберите из списка
              </div>
            </div>

            <div className="flex-1">
              <input
                type="text"
                placeholder="Дата похода"
                className="w-full bg-transparent border border-white border-opacity-30 rounded-lg px-4 py-3 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
              <div className="font-normal mt-2 ml-2 text-sm text-white">
                укажите диапазон
              </div>
            </div>

            <div className="flex-1">
              <CustomSelect
                options={participantsOptions}
                value={participants}
                setValue={setParticipants}
                placeholder="Участники"
              />
              <div className="font-normal mt-2 ml-2 text-sm text-white">
                минимум 4 человека
              </div>
            </div>

            <div className="md:w-auto">
              <button
                type="submit"
                className="w-full cursor-pointer mdd:w-auto px-6 py-3 bg-white text-emerald-900 font-medium rounded-sm
                hover:bg-emerald-900 hover:text-white hover:shadow-xl hover:scale-105
                transition-all duration-300"
              >
                Найти программу
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
