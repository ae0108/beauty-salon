import { motion } from "framer-motion";
import { FaHeart, FaAward, FaUserFriends, FaSpa } from "react-icons/fa";

const About = () => {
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
            О салоне
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Beauty Bliss — пространство красоты и комфорта
          </h1>

          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            Beauty Bliss — это современный салон красоты, где сочетаются
            профессионализм мастеров, качественные материалы и внимательное
            отношение к каждому клиенту. Мы стремимся создать атмосферу,
            в которой уход за собой становится приятным и вдохновляющим
            процессом.
          </p>

          <p className="text-gray-600 mt-4 leading-8 text-base md:text-lg">
            Наша команда работает для того, чтобы каждый гость чувствовал
            заботу, уверенность и комфорт. Мы внимательно прислушиваемся к
            пожеланиям клиентов и предлагаем решения, которые помогают
            подчеркнуть индивидуальность и естественную красоту.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-[32px] p-8 shadow-md border border-pink-100">
          <div className="text-accent text-2xl mb-4">
            <FaHeart />
          </div>

          <h2 className="text-2xl font-bold text-textDark mb-3">
            Наша миссия
          </h2>

          <p className="text-gray-600 leading-8">
            Мы стремимся помочь каждому клиенту чувствовать уверенность
            в своей внешности и получать удовольствие от ухода за собой.
            Красота — это не только внешний вид, но и ощущение гармонии
            и внутреннего комфорта.
          </p>
        </div>

        <div className="bg-white rounded-[32px] p-8 shadow-md border border-pink-100">
          <div className="text-accent text-2xl mb-4">
            <FaAward />
          </div>

          <h2 className="text-2xl font-bold text-textDark mb-3">
            Наш опыт
          </h2>

          <p className="text-gray-600 leading-8">
            Салон Beauty Bliss был открыт в 2015 году и за годы работы
            заслужил доверие множества клиентов. Мы постоянно развиваемся,
            изучаем новые техники и следим за современными тенденциями
            индустрии красоты.
          </p>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-8 md:p-10 shadow-md border border-pink-100">
        <h2 className="text-3xl font-bold text-textDark mb-6 text-center">
          Почему выбирают Beauty Bliss
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl border border-pink-100">
            <div className="text-accent text-3xl mb-4 flex justify-center">
              <FaUserFriends />
            </div>

            <h3 className="font-semibold text-textDark mb-2">
              Доверие клиентов
            </h3>

            <p className="text-gray-600 leading-7 text-sm">
              Мы ценим каждого гостя салона и стремимся сделать каждый визит
              приятным и запоминающимся.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border border-pink-100">
            <div className="text-accent text-3xl mb-4 flex justify-center">
              <FaSpa />
            </div>

            <h3 className="font-semibold text-textDark mb-2">
              Современные процедуры
            </h3>

            <p className="text-gray-600 leading-7 text-sm">
              Мы используем актуальные техники и качественные средства,
              чтобы добиться красивого и долговременного результата.
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl border border-pink-100">
            <div className="text-accent text-3xl mb-4 flex justify-center">
              <FaHeart />
            </div>

            <h3 className="font-semibold text-textDark mb-2">
              Забота о клиенте
            </h3>

            <p className="text-gray-600 leading-7 text-sm">
              Для нас важно, чтобы каждый клиент чувствовал внимание,
              уважение и индивидуальный подход.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;