import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FaSearch, FaSlidersH, FaClock } from "react-icons/fa";
import ServiceCard from "../components/ServiceCard.jsx";
import { useServices } from "../hooks/useServices.js";

const Services = () => {
  const { services = [], loading } = useServices();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filteredServices = useMemo(() => {
    let result = services.filter((service) =>
      service.name.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "price-asc") {
      result = [...result].sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "price-desc") {
      result = [...result].sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "duration-asc") {
      result = [...result].sort((a, b) => Number(a.duration) - Number(b.duration));
    }

    if (sort === "duration-desc") {
      result = [...result].sort((a, b) => Number(b.duration) - Number(a.duration));
    }

    return result;
  }, [services, search, sort]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton height={220} borderRadius={24} />
        <Skeleton height={80} borderRadius={20} />
        <Skeleton count={6} height={280} borderRadius={24} />
      </div>
    );
  }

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
            Услуги салона
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Уход, стиль и красота в одном месте
          </h1>
          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            В Beauty Bliss вы можете выбрать услуги для ухода за волосами,
            ногтями, кожей и образом в целом. Мы предлагаем современные процедуры,
            комфортную атмосферу и профессиональный подход, чтобы каждый визит
            приносил красивый результат и приятные эмоции.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Широкий выбор процедур</h3>
            <p className="text-gray-600 leading-7 text-sm">
              От базового ухода до комплексных процедур для создания полного и
              гармоничного образа.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Прозрачные цены</h3>
            <p className="text-gray-600 leading-7 text-sm">
              Вы сразу видите стоимость и длительность процедуры, поэтому легко
              планируете визит заранее.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Удобная онлайн-запись</h3>
            <p className="text-gray-600 leading-7 text-sm">
              Выберите подходящую услугу и быстро перейдите к оформлению записи
              без лишних звонков и ожидания.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100">
        <div className="flex flex-col xl:flex-row gap-4 xl:items-center xl:justify-between">
          <div className="relative w-full xl:max-w-xl">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск по названию услуги"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-pink-100 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>

          <div className="flex items-center gap-3 w-full xl:w-auto">
            <div className="flex items-center gap-2 text-gray-500 whitespace-nowrap">
              <FaSlidersH />
              <span>Сортировка</span>
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full xl:w-[250px] px-4 py-4 rounded-2xl border border-pink-100 focus:outline-none focus:ring-2 focus:ring-accent/30 bg-white"
            >
              <option value="default">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="duration-asc">Сначала быстрее</option>
              <option value="duration-desc">Сначала дольше</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-gray-500">
          <p>
            Найдено услуг: <span className="font-semibold text-textDark">{filteredServices.length}</span>
          </p>
          <p className="flex items-center gap-2">
            <FaClock className="text-accent" />
            Уточняйте точное время процедуры при записи
          </p>
        </div>
      </section>

      {filteredServices.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} showDetails />
          ))}
        </section>
      ) : (
        <section className="bg-white rounded-[32px] p-10 text-center shadow-md border border-pink-100">
          <h2 className="text-2xl font-bold text-textDark">Ничего не найдено</h2>
          <p className="text-gray-600 mt-3 leading-7 max-w-2xl mx-auto">
            По вашему запросу пока не найдено подходящих услуг. Попробуйте изменить
            текст поиска или сбросить сортировку, чтобы увидеть все доступные варианты.
          </p>
        </section>
      )}

      <section className="bg-gradient-to-r from-accent to-pink-500 rounded-[32px] p-8 md:p-10 text-white">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold">
            Не знаете, какую услугу выбрать?
          </h2>
          <p className="mt-4 text-white/90 leading-8">
            Перейдите к записи и выберите удобную категорию, либо посмотрите наших
            мастеров, чтобы подобрать специалиста под ваш запрос и желаемый результат.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center bg-white text-accent px-6 py-3 rounded-full font-semibold hover:scale-105 transition-all"
          >
            Перейти к записи
          </Link>
          <Link
            to="/masters"
            className="inline-flex items-center justify-center border border-white/30 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-all"
          >
            Посмотреть мастеров
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Services;