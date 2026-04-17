import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FaUserCircle,
  FaEnvelope,
  FaLock,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";
import { profileSchema } from "../utils/validators.js";
import { useAuth } from "../hooks/useAuth.js";
import { useAppointments } from "../hooks/useAppointments.js";
import api from "../services/api.js";
import { toast } from "react-toastify";
import Button from "../components/Button.jsx";
import FormInput from "../components/FormInput.jsx";

const statusMap = {
  pending: {
    label: "Ожидает подтверждения",
    className: "bg-yellow-100 text-yellow-700",
  },
  confirmed: {
    label: "Подтверждена",
    className: "bg-green-100 text-green-700",
  },
  cancelled: {
    label: "Отменена",
    className: "bg-red-100 text-red-700",
  },
  completed: {
    label: "Завершена",
    className: "bg-blue-100 text-blue-700",
  },
};

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { appointments = [], loading, cancelAppointment } = useAppointments({
    userId: user?.id,
  });
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      password: user?.password || "",
    },
  });

  const activeAppointments = useMemo(
    () => appointments.filter((item) => item.status !== "cancelled"),
    [appointments]
  );

  const cancelledAppointments = useMemo(
    () => appointments.filter((item) => item.status === "cancelled"),
    [appointments]
  );

  const onSubmit = async (data) => {
    if (!user?.id) return;

    setSaving(true);

    try {
      const response = await api.put(`/users/${user.id}`, data);
      updateUser(response.data);
      toast.success("Профиль успешно обновлён");
    } catch {
      toast.error("Не удалось обновить профиль");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = async (id) => {
    const confirmed = window.confirm("Вы действительно хотите отменить запись?");
    if (!confirmed) return;

    try {
      await cancelAppointment(id);
      toast.success("Запись успешно отменена");
    } catch {
      toast.error("Не удалось отменить запись");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton height={220} borderRadius={24} />
        <Skeleton height={320} borderRadius={24} />
        <Skeleton count={3} height={110} borderRadius={20} />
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-pink-500 text-white flex items-center justify-center text-4xl shadow-lg shrink-0">
              <FaUserCircle />
            </div>

            <div>
              <span className="text-accent font-semibold uppercase tracking-wider text-sm">
                Личный кабинет
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
                Здравствуйте, {user?.name || "гость"}
              </h1>
              <p className="text-gray-600 mt-4 leading-8 text-base md:text-lg max-w-3xl">
                Здесь вы можете обновить свои данные, просматривать все записи,
                следить за их статусом и при необходимости отменять будущие визиты.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-full lg:min-w-[420px]">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100 text-center">
              <div className="text-3xl font-bold text-accent">{appointments.length}</div>
              <p className="text-sm text-gray-600 mt-2">всего записей</p>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100 text-center">
              <div className="text-3xl font-bold text-accent">{activeAppointments.length}</div>
              <p className="text-sm text-gray-600 mt-2">активных записей</p>
            </div>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-pink-100 text-center">
              <div className="text-3xl font-bold text-accent">{cancelledAppointments.length}</div>
              <p className="text-sm text-gray-600 mt-2">отменённых записей</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[0.72fr_0.28fr] gap-8">
        <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100">
          <h2 className="text-2xl md:text-3xl font-bold text-textDark mb-6">
            Редактирование профиля
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
              <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
                <FaUserCircle className="text-accent" />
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
                placeholder="Введите новый пароль"
                {...register("password")}
                error={errors.password}
              />
            </div>

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? "Сохранение..." : "Сохранить изменения"}
            </Button>
          </form>
        </div>

        <div className="bg-gradient-to-br from-white to-rose-50 rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100 h-fit">
          <h2 className="text-2xl font-bold text-textDark mb-5">
            Информация о профиле
          </h2>

          <div className="space-y-4">
            <div className="rounded-2xl border border-pink-100 bg-white p-4">
              <p className="text-sm text-gray-500 mb-1">Имя</p>
              <p className="font-semibold text-textDark">{user?.name || "Не указано"}</p>
            </div>

            <div className="rounded-2xl border border-pink-100 bg-white p-4">
              <p className="text-sm text-gray-500 mb-1">Email</p>
              <p className="font-semibold text-textDark">{user?.email || "Не указано"}</p>
            </div>

            <div className="rounded-2xl border border-pink-100 bg-white p-4">
              <p className="text-sm text-gray-500 mb-1">Статус аккаунта</p>
              <p className="font-semibold text-textDark">
                {user?.role === "admin" ? "Администратор" : "Пользователь"}
              </p>
            </div>

            <div className="rounded-2xl border border-pink-100 bg-white p-4">
              <p className="text-sm text-gray-500 mb-1">Активность</p>
              <p className="font-semibold text-textDark">
                У вас {activeAppointments.length} активных записей
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-textDark">
              Мои записи
            </h2>
            <p className="text-gray-600 mt-3 leading-7 max-w-3xl">
              Здесь отображаются ваши актуальные и прошлые визиты. Вы можете
              следить за датой, временем и статусом записи, а также отменять
              те визиты, которые больше не актуальны.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FaCheckCircle className="text-accent" />
            Обновляйте данные и управляйте визитами в одном месте
          </div>
        </div>

        {appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.map((appointment) => {
              const status = statusMap[appointment.status] || {
                label: appointment.status || "Без статуса",
                className: "bg-gray-100 text-gray-700",
              };

              return (
                <div
                  key={appointment.id}
                  className="rounded-3xl border border-pink-100 p-5 md:p-6 bg-gradient-to-r from-white to-rose-50"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 flex-grow">
                      <div>
                        <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                          <FaCalendarAlt className="text-accent" />
                          Дата
                        </p>
                        <p className="font-semibold text-textDark">
                          {appointment.date || "Не указана"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-1 flex items-center gap-2">
                          <FaClock className="text-accent" />
                          Время
                        </p>
                        <p className="font-semibold text-textDark">
                          {appointment.time || "Не указано"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-1">Услуга</p>
                        <p className="font-semibold text-textDark">
                          {appointment.service || appointment.serviceName || appointment.serviceId || "Не указана"}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-1">Мастер</p>
                        <p className="font-semibold text-textDark">
                          {appointment.master || appointment.masterName || appointment.masterId || "Не указан"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <span
                        className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${status.className}`}
                      >
                        {status.label}
                      </span>

                      {appointment.status !== "cancelled" && appointment.status !== "completed" && (
                        <Button
                          onClick={() => handleCancel(appointment.id)}
                          className="bg-red-500 hover:bg-red-600"
                        >
                          Отменить запись
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center rounded-[32px] border border-pink-100 bg-rose-50 p-10">
            <h3 className="text-2xl font-bold text-textDark">
              У вас пока нет записей
            </h3>
            <p className="text-gray-600 mt-3 leading-7 max-w-2xl mx-auto">
              После оформления первой записи информация о визите появится в этом
              разделе. Здесь вы сможете следить за статусом и управлять своими посещениями.
            </p>
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default Profile;