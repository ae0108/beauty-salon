import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { FaSearch, FaStar, FaUserTie } from "react-icons/fa";
import MasterCard from "../components/MasterCard.jsx";
import { useMasters } from "../hooks/useMasters.js";

const Masters = () => {
  const { masters = [], loading } = useMasters();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filteredMasters = useMemo(() => {
    let result = masters.filter((master) => {
      const text = `${master.name} ${master.specialty}`.toLowerCase();
      return text.includes(search.toLowerCase());
    });

    if (sort === "rating-desc") {
      result = [...result].sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    if (sort === "experience-desc") {
      result = [...result].sort((a, b) => Number(b.experience) - Number(a.experience));
    }

    if (sort === "name-asc") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [masters, search, sort]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton height={220} borderRadius={24} />
        <Skeleton height={80} borderRadius={20} />
        <Skeleton count={6} height={320} borderRadius={24} />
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
      <section className="bg-gradient-to-br from-white to-rose-50 rounded-[32px] p-8 md:p-10 border border-pink-100">
        <div className="max-w-3xl">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Команда салона
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Опытные мастера, которым можно доверять
          </h1>
          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            Наши специалисты внимательно относятся к пожеланиям клиентов,
            следят за современными тенденциями и помогают подобрать лучший вариант
            ухода или образа. Каждый мастер работает с акцентом на качество,
            аккуратность и комфорт.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Профессиональный подход</h3>
            <p className="text-gray-600 leading-7 text-sm">
              Мы подбираем специалистов, которые не только умеют хорошо выполнять
              работу, но и умеют слышать клиента.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Опыт и развитие</h3>
            <p className="text-gray-600 leading-7 text-sm">
              Наши мастера развиваются в профессии, изучают новые техники и
              совершенствуют навыки.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100">
            <h3 className="font-semibold text-textDark mb-2">Уважение к пожеланиям</h3>
            <p className="text-gray-600 leading-7 text-sm">
              Мы ценим индивидуальность каждого клиента и стараемся добиться
              именно того результата, который вы ожидаете.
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
              placeholder="Поиск по имени или специализации"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-pink-100 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full xl:w-[280px] px-4 py-4 rounded-2xl border border-pink-100 focus:outline-none focus:ring-2 focus:ring-accent/30 bg-white"
          >
            <option value="default">Сортировка по умолчанию</option>
            <option value="rating-desc">По рейтингу</option>
            <option value="experience-desc">По опыту</option>
            <option value="name-asc">По имени</option>
          </select>
        </div>

        <div className="mt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-gray-500">
          <p>
            Найдено мастеров: <span className="font-semibold text-textDark">{filteredMasters.length}</span>
          </p>
          <p className="flex items-center gap-2">
            <FaUserTie className="text-accent" />
            Выбирайте специалиста по опыту, рейтингу и направлению работы
          </p>
        </div>
      </section>

      {filteredMasters.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMasters.map((master) => (
            <MasterCard key={master.id} master={master} showDetails />
          ))}
        </section>
      ) : (
        <section className="bg-white rounded-[32px] p-10 text-center shadow-md border border-pink-100">
          <h2 className="text-2xl font-bold text-textDark">Мастера не найдены</h2>
          <p className="text-gray-600 mt-3 leading-7 max-w-2xl mx-auto">
            По вашему запросу сейчас нет совпадений. Попробуйте ввести другое имя,
            специализацию или сбросить фильтр поиска.
          </p>
        </section>
      )}

      <section className="bg-gradient-to-r from-accent to-pink-500 rounded-[32px] p-8 md:p-10 text-white">
        <div className="max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold">
            Хотите записаться к конкретному мастеру?
          </h2>
          <p className="mt-4 text-white/90 leading-8">
            Перейдите к странице записи и выберите специалиста, который лучше всего
            подходит вам по направлению, опыту и рейтингу.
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

export default Masters;