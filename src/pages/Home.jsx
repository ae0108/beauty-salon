import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import {
  FaStar,
  FaClock,
  FaAward,
  FaHeart,
  FaCheckCircle,
  FaSpa,
  FaUserTie,
  FaCalendarCheck,
} from "react-icons/fa";

import ServiceCard from "../components/ServiceCard.jsx";
import MasterCard from "../components/MasterCard.jsx";
import ReviewCard from "../components/ReviewCard.jsx";
import FAQ from "../components/FAQ.jsx";
import { useServices } from "../hooks/useServices.js";
import { useMasters } from "../hooks/useMasters.js";
import { useReviews } from "../hooks/useReviews.js";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const galleryImages = [
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80",
];

const InfoCard = ({ icon, title, description }) => {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-white rounded-3xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300 border border-pink-100"
    >
      <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center text-2xl mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-black">{title}</h3>
      <p className="text-gray-700 leading-7">{description}</p>
    </motion.div>
  );
};

const StatCard = ({ value, label }) => {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-lg text-center border border-white/40">
      <h3 className="text-2xl md:text-3xl font-bold text-black">{value}</h3>
      <p className="text-sm md:text-base text-gray-700 mt-1">{label}</p>
    </div>
  );
};

const Home = () => {
  const { services = [], loading: servicesLoading } = useServices({ limit: 4 });
  const { masters = [], loading: mastersLoading } = useMasters({ limit: 4 });
  const { reviews = [], loading: reviewsLoading } = useReviews({ limit: 3 });

  if (servicesLoading || mastersLoading || reviewsLoading) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton height={420} borderRadius={24} />
        <Skeleton height={180} count={3} borderRadius={20} />
      </div>
    );
  }

  return (
    <div className="space-y-12 md:space-y-16">
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative min-h-[620px] rounded-[32px] overflow-hidden flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />

        <div className="relative z-10 w-full px-6 md:px-10 lg:px-14 py-12">
          <div className="max-w-3xl text-white">
            <span className="inline-block mb-4 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm text-sm border border-white/20">
              Премиальный салон красоты • Онлайн-запись • Лучшие мастера
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Beauty Bliss — место, где красота становится стилем жизни
            </h1>

            <p className="text-base sm:text-lg md:text-xl mt-5 text-white leading-8 max-w-2xl">
              Современный салон красоты с профессиональными мастерами, стильной
              атмосферой, качественными материалами и удобной системой
              онлайн-записи. Мы создаём не просто услуги, а комфорт, уверенность
              и результат, к которому хочется возвращаться снова.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center bg-black hover:bg-gray-800 text-white px-7 py-4 rounded-full font-semibold shadow-xl transition-all hover:scale-105"
              >
                Записаться онлайн
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center bg-white text-black px-7 py-4 rounded-full font-semibold transition-all hover:bg-gray-100"
              >
                Посмотреть услуги
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-4xl">
              <StatCard value="1000+" label="довольных клиентов" />
              <StatCard value="15+" label="видов услуг" />
              <StatCard value="10+" label="опытных мастеров" />
              <StatCard value="4.9" label="средний рейтинг" />
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.12 }}
        className="space-y-8"
      >
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-black font-semibold uppercase tracking-wider text-sm">
            Почему выбирают нас
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-black">
            Всё для вашего удобства, уверенности и красоты
          </h2>
          <p className="text-gray-700 mt-4 leading-8">
            Мы стремимся не просто оказать услугу, а создать приятный опыт:
            от первого посещения сайта до результата, который действительно
            радует каждый день.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <InfoCard
            icon={<FaUserTie />}
            title="Сильная команда мастеров"
            description="У нас работают специалисты с опытом, хорошим вкусом, современным подходом и вниманием к деталям."
          />
          <InfoCard
            icon={<FaSpa />}
            title="Качественные материалы"
            description="Мы используем профессиональные средства и инструменты, чтобы каждая процедура была безопасной и давала красивый результат."
          />
          <InfoCard
            icon={<FaClock />}
            title="Удобная запись"
            description="Вы можете быстро выбрать услугу, мастера, дату и удобное время без лишних звонков и ожидания."
          />
          <InfoCard
            icon={<FaHeart />}
            title="Атмосфера заботы"
            description="Мы создаём уютное пространство, где клиент может расслабиться, почувствовать комфорт и доверие."
          />
        </div>
      </motion.section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="rounded-[28px] overflow-hidden shadow-md border border-pink-100 h-[260px]"
          >
            <img
              src={image}
              alt={`Beauty Bliss ${index + 1}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </section>

      <section className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-[32px] p-6 md:p-10 shadow-sm border border-pink-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <span className="text-black font-semibold uppercase tracking-wider text-sm">
              Услуги
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-black">
              Популярные услуги
            </h2>
            <p className="text-gray-700 mt-3 max-w-2xl leading-7">
              Самые востребованные процедуры, которые выбирают наши клиенты для
              регулярного ухода, обновления образа и уверенности в себе.
            </p>
          </div>

          <Link
            to="/services"
            className="text-black font-semibold hover:underline"
          >
            Смотреть все услуги
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-black font-semibold uppercase tracking-wider text-sm">
            Команда
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-black">
            Наши мастера
          </h2>
          <p className="text-gray-700 mt-4 leading-8">
            Каждый мастер — это профессионал, который умеет услышать пожелания
            клиента, предложить лучшее решение и выполнить работу качественно.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {masters.map((master) => (
            <MasterCard key={master.id} master={master} />
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/masters"
            className="inline-flex items-center justify-center border border-black text-black hover:bg-black hover:text-white transition-all px-6 py-3 rounded-full font-medium"
          >
            Смотреть всех мастеров
          </Link>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-6 md:p-10 shadow-md border border-pink-100">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-black font-semibold uppercase tracking-wider text-sm">
            Как это работает
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 text-black">
            Запись в салон за несколько простых шагов
          </h2>
          <p className="text-gray-700 mt-4 leading-8">
            Мы сделали процесс записи понятным и удобным, чтобы вы могли быстро
            оформить визит без сложностей и лишней траты времени.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard
            icon={<FaCheckCircle />}
            title="1. Выберите услугу"
            description="Ознакомьтесь со списком процедур, их описанием, стоимостью и выберите то, что подходит именно вам."
          />
          <InfoCard
            icon={<FaAward />}
            title="2. Подберите мастера"
            description="Посмотрите профили специалистов, опыт работы, рейтинг и выберите мастера, которому доверяете."
          />
          <InfoCard
            icon={<FaCalendarCheck />}
            title="3. Подтвердите запись"
            description="Укажите дату и удобное время, оформите запись и приходите в салон в назначенный день."
          />
        </div>
      </section>

      <section className="bg-gradient-to-br from-white to-rose-50 rounded-[32px] p-6 md:p-10 border border-pink-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <span className="text-black font-semibold uppercase tracking-wider text-sm">
              Отзывы
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-black">
              Что говорят клиенты
            </h2>
            <p className="text-gray-700 mt-3 max-w-2xl leading-7">
              Нам важно, чтобы каждый клиент уходил довольным. Именно поэтому
              мы уделяем внимание сервису, качеству и деталям на каждом этапе.
            </p>
          </div>

          <div className="flex items-center gap-2 text-yellow-500 font-semibold">
            <FaStar />
            <span className="text-gray-800">Высокий рейтинг и доверие клиентов</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            to="/reviews"
            className="inline-flex items-center justify-center text-black font-semibold hover:underline"
          >
            Читать все отзывы
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-white rounded-[32px] p-8 shadow-md border border-pink-100">
          <span className="text-black font-semibold uppercase tracking-wider text-sm">
            Наш подход
          </span>
          <h2 className="text-3xl font-bold mt-3 text-black">
            Красота без спешки и стресса
          </h2>
          <p className="text-gray-700 mt-4 leading-8">
            Мы считаем, что визит в салон должен быть не просто процедурой,
            а маленьким отдыхом. Поэтому в Beauty Bliss вы получаете не только
            качественную услугу, но и атмосферу, где можно расслабиться,
            почувствовать заботу и уйти с отличным настроением.
          </p>

          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-3 text-gray-800">
              <FaCheckCircle className="text-black mt-1" />
              Индивидуальный подход к каждому клиенту
            </li>
            <li className="flex items-start gap-3 text-gray-800">
              <FaCheckCircle className="text-black mt-1" />
              Понятные цены и прозрачная система записи
            </li>
            <li className="flex items-start gap-3 text-gray-800">
              <FaCheckCircle className="text-black mt-1" />
              Уютная атмосфера и чистота во всех зонах салона
            </li>
            <li className="flex items-start gap-3 text-gray-800">
              <FaCheckCircle className="text-black mt-1" />
              Современные тренды, техники и профессиональный сервис
            </li>
          </ul>
        </div>

        <div
          className="relative rounded-[32px] overflow-hidden shadow-xl min-h-[420px] flex items-end"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-8 text-white">
            <span className="uppercase tracking-wider text-sm text-white/90 font-semibold">
              Специальное предложение
            </span>
            <h2 className="text-3xl font-bold mt-3">
              Запишитесь уже сегодня
            </h2>
            <p className="mt-4 text-white leading-8 max-w-xl">
              Откройте для себя качественный уход, профессиональный сервис и
              атмосферу, в которую хочется возвращаться снова.
            </p>

            <div className="mt-8">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Перейти к записи
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
    </div>
  );
};

export default Home;