import { motion } from "framer-motion";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";

const Contacts = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-10"
    >
      <section className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-[32px] p-8 md:p-10 border border-pink-100">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Контакты салона
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Мы всегда на связи и готовы помочь с записью
          </h1>

          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            Если у вас есть вопросы по услугам, мастерам, стоимости или времени
            записи, свяжитесь с нами удобным способом. Мы поможем подобрать
            подходящую процедуру, уточнить детали визита и быстро оформить запись.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[0.55fr_0.45fr] gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-[32px] p-6 shadow-md border border-pink-100">
            <div className="w-14 h-14 rounded-2xl bg-pink-100 text-accent flex items-center justify-center text-2xl mb-4">
              <FaMapMarkerAlt />
            </div>
            <h2 className="text-2xl font-bold text-textDark mb-3">Адрес</h2>
            <p className="text-gray-600 leading-8">
              г. Москва, ул. Ленина, 10
            </p>
            <p className="text-gray-600 leading-8 mt-2">
              Удобное расположение с комфортным подъездом и близостью к основным
              городским маршрутам.
            </p>
          </div>

          <div className="bg-white rounded-[32px] p-6 shadow-md border border-pink-100">
            <div className="w-14 h-14 rounded-2xl bg-pink-100 text-accent flex items-center justify-center text-2xl mb-4">
              <FaPhone />
            </div>
            <h2 className="text-2xl font-bold text-textDark mb-3">Телефон</h2>
            <p className="text-gray-600 leading-8">
              +7 (495) 123-45-67
            </p>
            <p className="text-gray-600 leading-8 mt-2">
              Позвоните нам, если хотите уточнить детали записи, стоимость услуг
              или доступное время.
            </p>
          </div>

          <div className="bg-white rounded-[32px] p-6 shadow-md border border-pink-100">
            <div className="w-14 h-14 rounded-2xl bg-pink-100 text-accent flex items-center justify-center text-2xl mb-4">
              <FaEnvelope />
            </div>
            <h2 className="text-2xl font-bold text-textDark mb-3">Email</h2>
            <p className="text-gray-600 leading-8">
              info@beautybliss.ru
            </p>
            <p className="text-gray-600 leading-8 mt-2">
              Напишите нам, если хотите получить подробную консультацию или
              задать вопрос в удобном формате.
            </p>
          </div>

          <div className="bg-white rounded-[32px] p-6 shadow-md border border-pink-100">
            <div className="w-14 h-14 rounded-2xl bg-pink-100 text-accent flex items-center justify-center text-2xl mb-4">
              <FaClock />
            </div>
            <h2 className="text-2xl font-bold text-textDark mb-3">График работы</h2>
            <p className="text-gray-600 leading-8">
              Ежедневно с 09:00 до 21:00
            </p>
            <p className="text-gray-600 leading-8 mt-2">
              Мы работаем без выходных, чтобы вы могли выбрать удобное время
              для визита даже при плотном графике.
            </p>
          </div>

          <div className="md:col-span-2 bg-gradient-to-r from-accent to-pink-500 rounded-[32px] p-6 text-white shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Мы в мессенджерах и соцсетях</h2>
            <p className="text-white/90 leading-8">
              Следите за новыми работами мастеров, специальными предложениями,
              полезными советами по уходу и свежими новостями салона.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/15 border border-white/20 flex items-center justify-center hover:bg-white/25 transition-all"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/15 border border-white/20 flex items-center justify-center hover:bg-white/25 transition-all"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-white/15 border border-white/20 flex items-center justify-center hover:bg-white/25 transition-all"
              >
                <FaTelegramPlane />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100">
          <h2 className="text-2xl md:text-3xl font-bold text-textDark mb-4">
            Как нас найти
          </h2>

          <p className="text-gray-600 leading-8 mb-6">
            Салон расположен в удобной части города, поэтому до нас легко
            добраться как на личном транспорте, так и на общественном. Для
            удобства клиентов здесь можно разместить карту или встроенный
            виджет Yandex Maps / Google Maps.
          </p>

          <div className="rounded-[28px] overflow-hidden border border-pink-100 bg-gradient-to-br from-rose-50 to-pink-50 h-[420px] flex items-center justify-center text-center px-6">
            <div>
              <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-md flex items-center justify-center text-accent text-3xl mb-5">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-2xl font-bold text-textDark mb-3">
                Место для карты
              </h3>
              <p className="text-gray-600 leading-8 max-w-md">
                Здесь можно вставить iframe-карту, чтобы клиенты могли быстро
                посмотреть точное местоположение салона и маршрут.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Contacts;