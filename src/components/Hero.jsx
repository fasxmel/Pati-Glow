import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "/logo1.png";

function Hero() {
  const [open, setOpen] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [visible, setVisible] = useState(false);


  // ✨ Fade-in ефект
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`absolute top-0 left-0 w-full h-screen overflow-hidden text-white transition-opacity duration-1000 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      
      {/* 🩶 Тъмен overlay */}
      <div className="absolute inset-0 bg-center bg-cover bg-[url('/bg-hero1.png')]" />


      {/* 🧭 Навигация */}
      <nav className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-6 py-4 ">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover"
          />
        </div>

        {/* Desktop меню */}
        <ul className="hidden md:flex space-x-8 text-lg font-medium">
          
          <li className="hover:text-gray-300 cursor-pointer transition">
            <Link to="/projects">Проекти</Link>
          </li>
          <li
            onClick={() => {
              setShowContact(true);
              setOpen(false);
            }}
            className="hover:text-gray-300 cursor-pointer flex items-center gap-1 transition"
          >
            <Phone size={18} />
            Контакт
          </li>
        </ul>

        {/* Mobile бутон */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 bg-black/40 rounded-lg focus:outline-none"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Dropdown */}
        {open && (
          <div className="absolute top-20 right-4 bg-black/80 backdrop-blur-md p-4 rounded-xl md:hidden space-y-4 text-base">
            
            <p onClick={() => setOpen(false)}>
              <Link to="/projects" className="hover:text-gray-300 transition">
                Проекти
              </Link>
            </p>
            <p
              onClick={() => {
                setShowContact(true);
                setOpen(false);
              }}
              className="hover:text-gray-300 cursor-pointer transition"
            >
              Контакт
            </p>
          </div>
        )}

      </nav>

      {/* 💡 Основно съдържание */}
      <main className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg leading-snug">
          Изкопни Работи с Багер и Строителстелна Техника
          <br />
          <span className="text-red-500">"Про Динами"</span>
        </h1>
        <p className="text-base sm:text-lg md:text-2xl max-w-2xl text-gray-200 mb-8 drop-shadow-md">
          Изграждаме дренажи, канали, улици и даваме професионални съвети
          за всичко свързано със строителството.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/projects"
            className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl font-semibold transition"
          >
            Моите проекти
          </Link>
          <button
            onClick={() => setShowContact(true)}
            className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition"
          >
            Контакт
          </button>
        </div>
      </main>

      {/* ☎️ Popup за контакт */}
      {showContact && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setShowContact(false)}
        >
          <div
            className="relative bg-white/10 border border-white/20 rounded-2xl p-8 shadow-xl text-center w-[90%] max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowContact(false)}
              className="absolute top-4 right-4 text-white hover:text-red-400 transition"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl text-red-500 font-bold mb-3 flex items-center justify-center gap-2">
              <Phone size={24} /> Свържи се с мен
            </h2>
            <a
              href="tel:+359889933321"
              className="text-lg sm:text-xl text-gray-200 hover:text-white transition underline underline-offset-4 block"
            >
              📞 +359 889 933 321
            </a>
            <a
              href="mailto:tstoicho87@gmail.com"
              className="block text-lg sm:text-xl text-gray-200 hover:text-white transition underline underline-offset-4 mt-2"
            >
              ✉️ tstoicho87@gmail.com
            </a>
          </div>
        </div>
      )}

    </div>
  );
}

export default Hero;
