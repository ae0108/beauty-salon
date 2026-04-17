import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaUser, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import { toast } from "react-toastify";
import { registerSchema } from "../utils/validators.js";
import api from "../services/api.js";
import Button from "../components/Button.jsx";
import FormInput from "../components/FormInput.jsx";

const Register = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setSubmitting(true);

    try {
      await api.post("/users", { ...data, role: "user" });
      toast.success("Регистрация прошла успешно. Теперь войдите в аккаунт");
      navigate("/login");
    } catch {
      toast.error("Не удалось зарегистрироваться");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[36px] shadow-xl border border-pink-100 bg-white">
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-accent to-pink-500 text-white p-10">
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
              Beauty Bliss
            </span>
            <h1 className="text-4xl font-bold mt-6 leading-tight">
              Создайте аккаунт и управляйте своими визитами онлайн
            </h1>
            <p className="mt-5 text-white/90 leading-8">
              После регистрации вы сможете быстро записываться на услуги,
              выбирать мастеров, отслеживать свои визиты и пользоваться сайтом
              ещё удобнее.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 rounded-2xl p-4">
              Простая регистрация за несколько минут
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              Личный кабинет с информацией о записях
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              Быстрый доступ к услугам и мастерам салона
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="max-w-md mx-auto">
            <div className="mb-8">
              <p className="text-accent font-semibold uppercase tracking-wider text-sm">
                Регистрация
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-textDark mt-3">
                Создание аккаунта
              </h2>
              <p className="text-gray-600 mt-4 leading-7">
                Заполните форму, чтобы создать личный кабинет и пользоваться
                всеми возможностями сайта.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
                <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
                  <FaUser className="text-accent" />
                  Имя
                </label>
                <FormInput
                  placeholder="Введите ваше имя"
                  {...register("name")}
                  error={errors.name}
                />
              </div>

              <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
                <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
                  <FaEnvelope className="text-accent" />
                  Email
                </label>
                <FormInput
                  type="email"
                  placeholder="Введите email"
                  {...register("email")}
                  error={errors.email}
                />
              </div>

              <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
                <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
                  <FaLock className="text-accent" />
                  Пароль
                </label>
                <FormInput
                  type="password"
                  placeholder="Создайте пароль"
                  {...register("password")}
                  error={errors.password}
                />
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "Создание аккаунта..." : "Зарегистрироваться"}
              </Button>
            </form>

            <p className="mt-6 text-center text-gray-600">
              Уже есть аккаунт?{" "}
              <Link
                to="/login"
                className="text-accent font-semibold hover:underline"
              >
                Войти
              </Link>
            </p>

            <div className="mt-8 pt-6 border-t border-pink-100">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-textDark hover:text-accent transition-colors"
              >
                Вернуться на главную
                <FaArrowRight className="text-sm" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;