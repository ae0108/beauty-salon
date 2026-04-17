import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaWhatsapp,
  FaTelegramPlane,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="mt-16 bg-gradient-to-b from-white to-rose-50 border-t border-pink-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-pink-500 text-white flex items-center justify-center font-bold shadow-md">
                BB
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-textDark">
                  Beauty Bliss
                </h3>
                <p className="text-sm text-gray-500">
                  салон красоты с заботой о каждом клиенте
                </p>
              </div>
            </div>

            <p className="text-gray-600 leading-7">
              Beauty Bliss — это пространство, где профессиональный уход,
              современный сервис и приятная атмосфера сочетаются в одном месте.
              Мы помогаем подчеркнуть естественную красоту и сделать каждый визит
              по-настоящему комфортным.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-textDark mb-5">Навигация</h4>
            <div className="flex flex-col gap-3 text-gray-600">
              <Link to="/" className="hover:text-accent transition-colors">
                Главная
              </Link>
              <Link to="/about" className="hover:text-accent transition-colors">
                О салоне
              </Link>
              <Link to="/services" className="hover:text-accent transition-colors">
                Услуги
              </Link>
              <Link to="/masters" className="hover:text-accent transition-colors">
                Мастера
              </Link>
              <Link to="/reviews" className="hover:text-accent transition-colors">
                Отзывы
              </Link>
              <Link to="/contacts" className="hover:text-accent transition-colors">
                Контакты
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-textDark mb-5">Контакты</h4>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-accent mt-1" />
                <p>г. Бишкек, удобное расположение в центре города</p>
              </div>
              <div className="flex items-start gap-3">
                <FaPhoneAlt className="text-accent mt-1" />
                <p>+996 (700) 123-456</p>
              </div>
              <div className="flex items-start gap-3">
                <FaClock className="text-accent mt-1" />
                <p>Ежедневно с 09:00 до 21:00 без выходных</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-textDark mb-5">Мы на связи</h4>
            <p className="text-gray-600 leading-7 mb-5">
              Следите за нашими новостями, специальными предложениями и новыми
              работами мастеров в социальных сетях и мессенджерах.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white shadow-md border border-pink-100 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white shadow-md border border-pink-100 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white shadow-md border border-pink-100 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all"
              >
                <FaTelegramPlane />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-pink-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Beauty Bliss. Все права защищены.</p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-accent transition-colors">
              О салоне
            </Link>
            <Link to="/contacts" className="hover:text-accent transition-colors">
              Контакты
            </Link>
            <Link to="/booking" className="hover:text-accent transition-colors">
              Онлайн-запись
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;