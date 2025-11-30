import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, Menu, Phone } from "lucide-react";
import logo from "/logo1.png";

function Projects() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [open, setOpen] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [visible, setVisible] = useState(false);

  // ✨ Fade-in ефект при зареждане
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      id: 1,
      title: "Изграждане на Обратна Вода",
      videoUrl: "/video7.mp4",
    },
    {
      id: 2,
      title: "Септична Яма",
      videoUrl: "/video2.mp4",
    },
    {
      id: 3,
      title: "Изчистване на Терен",
      videoUrl: "/video6.mp4",
    },
    {
      id: 4,
      title: "Основи на Къща",
      videoUrl: "/video4.mp4",
    },
    {
      id: 5,
      title: "Водопровод",
      videoUrl: "/video5.mp4",
    },
    
  ];

  return (
    <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: visible ? 1 : 0 }}
  transition={{ duration: 0.8 }}
  className="min-h-screen relative bg-white-100"
>
  {/* Background */}
  <div className="absolute inset-0 bg-center bg-cover bg-[url('/bg-hero1.png')] z-0"></div>

  {/* Main content wrapper */}
  <div className="relative z-10 min-h-screen flex flex-col">

    {/* 🌐 Sticky Navbar */}
    <nav className="sticky top-0 left-0 w-full z-20 flex items-center justify-between px-4 sm:px-6 lg:px-12 py-3 sm:py-4 bg-black/50 backdrop-blur-md text-white">
      <div className="flex items-center">
        <img
          src={logo}
          alt="Logo"
          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-6 lg:space-x-8 text-base sm:text-lg font-medium">
        <li className="hover:text-gray-300 cursor-pointer transition">
          <Link to="/">Начало</Link>
        </li>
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

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden p-2 bg-black/40 rounded-lg focus:outline-none"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-16 right-4 bg-black/80 backdrop-blur-md p-4 rounded-xl md:hidden space-y-4 text-base">
          <p>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="cursor-pointer hover:text-gray-300 transition"
            >
              Начало
            </Link>
          </p>
          <p>
            <Link
              to="/projects"
              onClick={() => setOpen(false)}
              className="cursor-pointer hover:text-gray-300 transition"
            >
              Проекти
            </Link>
          </p>
          <p
            onClick={() => {
              setShowContact(true);
              setOpen(false);
            }}
            className="cursor-pointer hover:text-gray-300 transition"
          >
            Контакт
          </p>
        </div>
      )}
    </nav>

    {/* 🎥 Gallery */}
    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-white mt-10 mb-8 px-4">
      Моите проекти
    </h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-0 pb-16">
      {projects.map((project) => (
        <motion.div
          key={project.id}
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer transition"
          onClick={() => setSelectedVideo(project.videoUrl)}
        >
          <video
            src={project.videoUrl}
            alt={project.title}
            muted
            preload="metadata"
            playsInline
            className="w-full h-48 sm:h-56 lg:h-64 object-cover"
          />
          <div className="p-4">
            <h2 className="font-semibold text-lg sm:text-xl">{project.title}</h2>
          </div>
        </motion.div>
      ))}
    </div>

    {/* 🖥️ Video Modal */}
    {selectedVideo && (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-black rounded-xl w-full max-w-3xl shadow-xl"
        >
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-3 right-3 text-white hover:text-red-400 transition"
          >
            <X size={28} />
          </button>
          <div className="aspect-video w-full rounded-xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src={selectedVideo}
              title="Project video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      </div>
    )}

    {/* ☎️ Contact Popup */}
    {showContact && (
      <div
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        onClick={() => setShowContact(false)}
      >
        <div
          className="relative bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 shadow-xl text-center w-full max-w-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setShowContact(false)}
            className="absolute top-4 right-4 text-white hover:text-red-400 transition"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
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
</motion.div>

  );
}
export default Projects;
