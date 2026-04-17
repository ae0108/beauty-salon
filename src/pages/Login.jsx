import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";
import { toast } from "react-toastify";
import { loginSchema } from "../utils/validators.js";
import { login } from "../store/slices/authSlice.js";
import api from "../services/api.js";
import Button from "../components/Button.jsx";
import FormInput from "../components/FormInput.jsx";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setSubmitting(true);

    try {
      const response = await api.get("/users", {
        params: { email: data.email, password: data.password },
      });

      if (response.data.length > 0) {
        const user = response.data[0];
        dispatch(login(user));
        localStorage.setItem("token", user.id);
        toast.success("Вход выполнен успешно");
        navigate(user.role === "admin" ? "/admin/dashboard" : "/profile");
      } else {
        toast.error("Неверный email или пароль");
      }
    } catch {
      toast.error("Не удалось выполнить вход");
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
              С возвращением в мир красоты и комфорта
            </h1>
            <p className="mt-5 text-white/90 leading-8">
              Войдите в личный кабинет, чтобы управлять своими записями,
              просматривать историю посещений и быстро оформлять новые визиты
              в салон.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 rounded-2xl p-4">
              Быстрый доступ к записи и выбранным услугам
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              Удобное управление профилем и историей визитов
            </div>
            <div className="bg-white/10 rounded-2xl p-4">
              Комфортный сервис и сохранение ваших данных
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="max-w-md mx-auto">
            <div className="mb-8">
              <p className="text-accent font-semibold uppercase tracking-wider text-sm">
                Авторизация
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-textDark mt-3">
                Вход в аккаунт
              </h2>
              <p className="text-gray-600 mt-4 leading-7">
                Укажите свои данные, чтобы войти в личный кабинет и продолжить
                работу с сайтом.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
                <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
                  <FaEnvelope className="text-accent" />
                  Email
                </label>
                <FormInput
                  type="email"
                  placeholder="Введите ваш email"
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
                  placeholder="Введите пароль"
                  {...register("password")}
                  error={errors.password}
                />
              </div>

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? "Выполняем вход..." : "Войти в аккаунт"}
              </Button>
            </form>

            <p className="mt-6 text-center text-gray-600">
              Ещё нет аккаунта?{" "}
              <Link
                to="/register"
                className="text-accent font-semibold hover:underline"
              >
                Зарегистрироваться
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

export default Login;