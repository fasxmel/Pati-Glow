import { useState, useEffect } from "react";
import { Menu, X, Phone, Heart, Info, Users, Mail } from "lucide-react";
import logo from "/logo2.png";

export default function Salon() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false); // За fade-in ефекта
  const slidesCount = 3;

  // ✨ Fade-in ефект
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  // Функции за слайдера
  function showSlide(index) {
    if (index >= slidesCount) setSlideIndex(0);
    else if (index < 0) setSlideIndex(slidesCount - 1);
    else setSlideIndex(index);
  }
  function prevSlide() {
    showSlide(slideIndex - 1);
  }
  function nextSlide() {
    showSlide(slideIndex + 1);
  }

  const slideData = [
    {
      id: 0,
      title: "Success is when i see my clients smile",
      subtitle: "Beauty Spa",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      bg: "/bg-hero1.jpg",
    },
    {
      id: 1,
      title: "Fall in love with your reflection",
      subtitle: "beauty spa",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      bg: "/bg-hero2.jpg",
    },
    {
      id: 2,
      title: "A woman who cuts her hair is about to change her life",
      subtitle: "beauty spa",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      bg: "/bg-hero3.jpg",
    },
  ];

  const menuItems = [
    { name: "SKILLS", icon: Heart },
    { name: "INFO", icon: Info },
  ];

  const contacts = [
    { icon: <Phone size={30} />, title: "Call Us", detail: "+92 333 492021" },
    {
      icon: <Mail size={30} />,
      title: "Email",
      detail: "info@beautysalon.com",
    },
    { icon: <Users size={30} />, title: "Social", detail: "@annacodingcorner" },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-opacity duration-1000 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* 🧭 Навигация (Fixed) */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#ae827a]/50 backdrop-blur-sm shadow-md">
        <nav className="flex items-center justify-between px-2 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-12 h-12 rounded-full" />
            <h1 className="text-2xl font-extralight mask-b-from-neutral-500 ">
              <span className="block ">Pati</span>
            </h1>
            <span className="text-black  text-2xl font-extralight mask-b-from-neutral-500">
              Glow
            </span>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 text-center w-full max-w-4xl text-black text-2xl font-extralight">
            {contacts.map((c, i) => (
              <div
                key={i}
                className="text-salonPrimary flex flex-col items-center"
              >
                <div className="text-4xl mb-3">{c.icon}</div>
                <h4 className="text-xl font-semibold mb-1">{c.title}</h4>
                <span className="text-black text-sm sm:text-base">
                  {c.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop меню */}
          <ul className="hidden md:flex space-x-8 text-lg text-black items-center font-extralight mask-b-from-neutral-500">
            {menuItems.map((item) => (
              <li
                key={item.name}
                className="hover:text-[#f17765] cursor-pointer transition"
              >
                <a href={`#${item.name.toLowerCase()}`}>{item.name}</a>
              </li>
            ))}
          </ul>

          {/* Mobile бутон */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 bg-black/20 rounded-lg focus:outline-none text-black"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden  bg-[#ae827a]/50 backdrop-blur-sm shadow-md text-black items-center font-extralight mask-b-from-neutral-500 px-6 py-4">
            <ul className="flex flex-col gap-3 text-base">
              {menuItems.map((item) => (
                <li key={item.name} onClick={() => setMenuOpen(false)}>
                  <a
                    className="block hover:text-[#f17765] cursor-pointer transition"
                    href={`#${item.name.toLowerCase()}`}
                  >
                    <item.icon size={18} className="inline mr-2" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* SLIDER (Hero Section) */}
      <section className="w-full relative -mb-6">
        {slideData.map((slide, idx) => (
          <div
            key={slide.id}
            className={`${
              idx === slideIndex ? "block" : "hidden"
            } w-full h-[90vh] bg-cover bg-center transition-opacity duration-700`}
            style={{ backgroundImage: `url(${slide.bg})` }}
          >
            <div className="w-full h-full bg-black/50 flex items-center justify-center">
              <div className="w-11/12 md:w-3/5 text-center text-white p-4">
                <p className="capitalize text-xl font-serif drop-shadow-md">
                  {slide.subtitle}
                </p>
                <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif mt-4 leading-snug drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="mt-4 font-light text-base md:text-xl max-w-2xl mx-auto text-gray-200 drop-shadow-md">
                  {slide.description}
                </p>
              </div>
            </div>
            
          </div>
        ))}

        {/* Controls */}
        <div className="absolute inset-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
          <button
            onClick={prevSlide}
            aria-label="Previous"
            className="pointer-events-auto text-3xl md:text-5xl text-gray-200 hover:text-white  p-2 rounded-full transition"
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next"
            className="pointer-events-auto text-3xl md:text-5xl text-gray-200 hover:text-white  p-2 rounded-full transition"
          >
            &#10095;
          </button>
        </div>

        {/* Dots */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
          {slideData.map((_, i) => (
            <button
              key={i}
              onClick={() => showSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`w-3 h-3 rounded-full ${
                i === slideIndex
                  ? "bg-salonPrimary ring-2 ring-white"
                  : "bg-white/50"
              } transition`}
            />
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-salonLight py-16">
        <div className="w-11/12 md:w-4/5 mx-auto text-center">
          <p className="text-salonPink text-lg font-serif">Our Skills</p>
          <h3 className="text-3xl md:text-4xl text-salonPrimary font-serif mt-2">
            HEALTHY, BEAUTIFUL AND BALANCED LIFE
          </h3>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                img: "/bg-procedure1.jpg",
                title: "Steam face cleansing",
                desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit.",
              },
              {
                img: "/bg-procedure2.jpg",
                title: "LED light therapy",
                desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit.",
              },
              {
                img: "/bg-procedure3.jpg",
                title: "Classic facial cleansing",
                desc: "Lorem ipsum dolor, sit amet consectetur adipisicing elit.",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-[#ae827a]/50 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-salonPrimary group transition duration-300"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="mx-auto object-cover rounded-xl mb-4"
                />
                <h4 className="text-xl font-semibold mt-4 text-salonPrimary group-hover:text-white">
                  {service.title}
                </h4>
                <p className="text-sm mt-3 text-gray-600 group-hover:text-gray-200">
                  {service.desc}
                </p>
                <button className="mt-6 text-salonPink group-hover:text-white font-semibold transition">
                  Details &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY (About Section) */}
      <section className="w-11/12 md:w-4/5 mx-auto py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 w-full order-2 md:order-1">
          <p className="text-salonPink text-lg font-fancy">our heritage</p>
          <h3 className="text-4xl text-salonPrimary font-bold mt-2">
            OUR STORY
          </h3>
          <p className="text-gray-600 mt-6 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas
            tempore, molestias nam debitis mollitia doloribus facere sed,
            voluptas maxime rem eveniet pariatur nostrum ea quos tenetur aliquid
            possimus hic laboriosam? Nostrum ea quos tenetur aliquid possimus
            hic laboriosam.
          </p>
        </div>
        <img
          src="/logo2.png"
          alt="our story"
          className="md:w-1/2 w-full rounded-2xl shadow-2xl object-cover h-96 order-1 md:order-2"
        />
      </section>

      {/* CONTACT */}
      <section className="py-16 text-center w-11/12 md:w-4/5 mx-auto">
        <p className="text-salonPink text-lg font-fancy">
          feel free to ask if any query
        </p>
        <h3 className="text-3xl md:text-4xl text-salonPrimary font-bold mt-2">
          CONTACT US
        </h3>

        <div className="mt-12 flex justify-center gap-10 sm:gap-16">
          {[
            {
              icon: <Phone size={30} />,
              title: "Call Us",
              detail: "+92 333 492021",
            },
            {
              icon: <Mail size={30} />,
              title: "Email",
              detail: "info@beautysalon.com",
            },
            {
              icon: <Users size={30} />,
              title: "Social",
              detail: "@annacodingcorner",
            },
          ].map((c, i) => (
            <div
              key={i}
              className="text-salonPrimary flex flex-col items-center"
            >
              <div className="text-4xl mb-3">{c.icon}</div>
              <h4 className="text-xl font-semibold mb-1">{c.title}</h4>
              <span className="text-gray-600">{c.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-4 mt-auto">
        copyright2025 @ Pati Glow all rights reserved
      </footer>
    </div>
  );
}
