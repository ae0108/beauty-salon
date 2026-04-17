import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCalendarCheck, FaClock, FaUserTie } from "react-icons/fa";
import AppointmentForm from "../components/AppointmentForm.jsx";

const Booking = () => {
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
            Онлайн-запись
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Забронируйте удобное время для визита
          </h1>

          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            Онлайн-запись позволяет выбрать услугу, мастера и удобное время
            всего за несколько минут. Мы стремимся сделать процесс максимально
            простым и понятным, чтобы вы могли быстро оформить визит и
            сосредоточиться на приятном ожидании результата.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="text-accent text-2xl mb-3">
              <FaCalendarCheck />
            </div>
            <h3 className="font-semibold text-textDark mb-2">
              Быстрая запись
            </h3>
            <p className="text-gray-600 leading-7 text-sm">
              Выберите услугу и оформите запись за несколько кликов без
              необходимости звонить в салон.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="text-accent text-2xl mb-3">
              <FaUserTie />
            </div>
            <h3 className="font-semibold text-textDark mb-2">
              Выбор мастера
            </h3>
            <p className="text-gray-600 leading-7 text-sm">
              Подберите специалиста по опыту, рейтингу и направлению работы,
              чтобы получить именно тот результат, который ожидаете.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="text-accent text-2xl mb-3">
              <FaClock />
            </div>
            <h3 className="font-semibold text-textDark mb-2">
              Удобное время
            </h3>
            <p className="text-gray-600 leading-7 text-sm">
              Планируйте визит в удобный день и время, чтобы процедура
              идеально вписалась в ваш график.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-6 md:p-10 shadow-md border border-pink-100">
        <h2 className="text-2xl md:text-3xl font-bold text-textDark mb-6 text-center">
          Оформление записи
        </h2>

        <AppointmentForm />
      </section>

      <section className="bg-gradient-to-r from-accent to-pink-500 rounded-[32px] p-8 md:p-10 text-white">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold">
            Хотите сначала выбрать мастера?
          </h2>

          <p className="mt-4 text-white/90 leading-8">
            Если вы предпочитаете сначала познакомиться со специалистами
            салона, перейдите к странице мастеров и выберите того, кто
            подходит вам по опыту, специализации и стилю работы.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Link
            to="/masters"
            className="inline-flex items-center justify-center bg-white text-accent px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all"
          >
            Посмотреть мастеров
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center justify-center border border-white/30 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-all"
          >
            Посмотреть услуги
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Booking;