import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  FaUserCircle,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaInstagram,
  FaCalendarCheck,
} from "react-icons/fa";
import { toast } from "react-toastify";

import Footer from "../components/Footer.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Banner from "../components/Banner.jsx";

const navLinks = [
  { to: "/", label: "Главная" },
  { to: "/about", label: "О салоне" },
  { to: "/services", label: "Услуги" },
  { to: "/masters", label: "Мастера" },
  { to: "/reviews", label: "Отзывы" },
  { to: "/contacts", label: "Контакты" },
];

const MainLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);

  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    localStorage.removeItem("token");

    try {
      dispatch({ type: "auth/logout" });
    } catch {}

    toast.success("Вы вышли из аккаунта");
    navigate("/login");
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `relative font-medium transition-all duration-300 ${
      isActive ? "text-black" : "text-gray-700 hover:text-black"
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <div className="hidden lg:block border-b border-pink-100 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <FaPhoneAlt className="text-amber-500" />
              +996 (700) 123-456
            </span>
            <span>Ежедневно: 09:00 – 21:00</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Премиальный уход и сервис для вашей красоты</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black transition-colors"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="w-11 h-11 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                BB
              </div>
              <div className="leading-tight">
                <span className="block text-2xl font-serif font-bold text-black">
                  Beauty Bliss
                </span>
                <span className="hidden sm:block text-xs text-gray-500">
                  салон красоты нового уровня
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={navLinkClass}>
                  {({ isActive }) => (
                    <span className="relative">
                      {link.label}
                      <span
                        className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />
                    </span>
                  )}
                </NavLink>
              ))}

              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all font-semibold shadow-md"
              >
                <FaCalendarCheck className="text-sm" />
                Записаться
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-4">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 text-gray-800 hover:text-black transition-colors"
                  >
                    <FaUserCircle className="text-2xl" />
                    <span className="max-w-[140px] truncate">
                      {user?.name || "Профиль"}
                    </span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="text-red-500 hover:text-red-700 transition-colors flex items-center gap-2"
                  >
                    <FaSignOutAlt />
                    <span>Выйти</span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden sm:inline-flex text-gray-800 hover:text-black transition-colors font-medium"
                >
                  Войти / Регистрация
                </Link>
              )}

              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="md:hidden w-11 h-11 rounded-full border border-pink-200 flex items-center justify-center text-black hover:bg-pink-50 transition"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="md:hidden border-t border-pink-100 bg-white shadow-lg"
            >
              <div className="container mx-auto px-4 py-5 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `py-2 font-medium transition-colors ${
                        isActive ? "text-black" : "text-gray-700 hover:text-black"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}

                <Link
                  to="/booking"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all font-semibold shadow-md"
                >
                  <FaCalendarCheck className="text-sm" />
                  Записаться
                </Link>

                {isAuthenticated ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="py-2 text-gray-800 hover:text-black transition-colors"
                    >
                      Профиль
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-left py-2 text-red-500 hover:text-red-700 transition-colors"
                    >
                      Выйти
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    className="py-2 text-gray-800 hover:text-black transition-colors"
                  >
                    Войти / Регистрация
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {location.pathname === "/" && <Banner />}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs />
      </div>

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 lg:py-14"
      >
        {children}
      </motion.main>

      <Footer />
    </div>
  );
};

export default MainLayout;