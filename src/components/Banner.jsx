import { Link } from "react-router-dom";
import { FaGift, FaArrowRight } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="bg-gradient-to-r from-accent to-pink-500 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <FaGift />
            </div>
            <div>
              <p className="font-semibold text-lg">
                Скидка 20% на первое посещение салона
              </p>
              <p className="text-white/90 text-sm md:text-base">
                Познакомьтесь с нашими услугами, атмосферой и мастерами на
                выгодных условиях уже при первой записи.
              </p>
            </div>
          </div>

          <Link
            to="/booking"
            className="inline-flex items-center gap-2 bg-white text-accent px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all shadow-lg"
          >
            Записаться сейчас
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;