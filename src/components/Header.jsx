import React, { useState, useEffect } from "react";
import Group192 from "../assets/images/Group192.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(0);

  const navLinks = [
    "Главная",
    "Про гида",
    "Программа тура",
    "Стоимость",
    "Блог",
    "Контакты",
  ];

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 max-w-[1180px] mx-auto w-full px-6 py-4 flex items-center justify-between transition-all duration-300
        ${scroll > 50 ? "bg-black/70 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="relative z-10">
          <a href="/">
            <img src={Group192} alt="Логотип" className="md:w-full w-[70%]" />
          </a>
        </div>

        <nav className="hidden md:flex flex-wrap gap-3 items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="font-semibold text-lg text-[#fdfdfd] hover:text-[#ffd700] transition-colors duration-300"
            >
              {link}
            </a>
          ))}

          <button className="rounded cursor-pointer px-6 py-3 bg-[#1a3e3e] text-white font-semibold hover:bg-[#2b5b5b] hover:shadow-lg transition-all duration-300">
            Консультация
          </button>
        </nav>

        <button
          className="md:hidden text-white text-3xl z-20"
          onClick={() => setMenuOpen(true)}
        >
          &#9776;
        </button>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col p-6 text-white">
          <div className="flex justify-between items-center mb-8">
            <img src={Group192} alt="Логотип" className="h-8" />
            <button className="text-3xl" onClick={() => setMenuOpen(false)}>
              &times;
            </button>
          </div>
          <nav className="flex flex-col gap-6 text-2xl">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="hover:text-[#ffd700] transition-colors duration-300"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="mt-6 px-6 py-3 bg-[#1a3e3e] hover:bg-[#2b5b5b] rounded-lg transition">
              Консультация
            </button>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
