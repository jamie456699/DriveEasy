import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { MdDirectionsCar } from "react-icons/md";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/cars", label: "Cars" },
  { path: "/booking", label: "Booking" },
  { path: "/calculator", label: "Calculator" },
  { path: "/about", label: "About" },
  { path: "/locations", label: "Locations" },
  { path: "/insurance", label: "Insurance" },
  { path: "/faq", label: "FAQ" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(function () {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll);
    return function () {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(
    function () {
      setMenuOpen(false);
    },
    [location],
  );

  return (
    <div>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#060810]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl" : "bg-transparent"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00e5c3] to-[#7b5cfa] flex items-center justify-center shadow-lg shadow-[#00e5c3]/20 group-hover:scale-110 transition-transform duration-300">
                <MdDirectionsCar className="text-[#060810] text-xl" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Drive<span className="text-[#00e5c3]">Easy</span>
              </span>
            </Link>

            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map(function (link) {
                return (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${location.pathname === link.path ? "text-[#00e5c3] bg-[#00e5c3]/10" : "text-[#8892aa] hover:text-white hover:bg-white/5"}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 text-sm text-[#8892aa]">
                <span className="text-[#00e5c3]">📞</span>
                <span>+234 801 234 5678</span>
              </div>

              <button
                onClick={function () {
                  setTheme(function (t) {
                    return t === "dark" ? "light" : "dark";
                  });
                }}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#8892aa] hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {theme === "dark" ? <FiSun size={16} /> : <FiMoon size={16} />}
              </button>

              <Link
                to="/booking"
                className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-[#00e5c3]/25 hover:-translate-y-0.5 transition-all duration-200"
              >
                Book Now
              </Link>

              <button
                onClick={function () {
                  setMenuOpen(!menuOpen);
                }}
                className="lg:hidden w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white"
              >
                {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden bg-[#060810]/98 backdrop-blur-xl border-t border-white/5">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(function (link) {
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${location.pathname === link.path ? "text-[#00e5c3] bg-[#00e5c3]/10" : "text-[#8892aa] hover:text-white hover:bg-white/5"}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/booking"
                className="block mt-4 px-4 py-3 bg-gradient-to-r from-[#00e5c3] to-[#00b89e] text-[#060810] font-bold text-sm rounded-xl text-center"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
