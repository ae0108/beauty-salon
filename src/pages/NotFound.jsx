import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4"
    >
      <div className="max-w-3xl w-full bg-white rounded-[36px] shadow-xl border border-pink-100 p-8 md:p-12 text-center">
        <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-accent to-pink-500 text-white flex items-center justify-center text-4xl font-bold shadow-lg">
          404
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-8">
          Страница не найдена
        </h1>

        <p className="text-gray-600 mt-5 leading-8 max-w-2xl mx-auto text-base md:text-lg">
          Похоже, что страница, на которую вы пытаетесь перейти, была удалена,
          перемещена или указана с ошибкой. Вернитесь на главную страницу и
          продолжите пользоваться сайтом.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all shadow-md"
          >
            Вернуться на главную
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center justify-center border border-pink-200 text-textDark px-6 py-3 rounded-full font-semibold hover:bg-pink-50 transition-all"
          >
            Посмотреть услуги
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default NotFound;