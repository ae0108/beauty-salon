import { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaCalendarAlt, FaClock, FaCut, FaUserTie } from "react-icons/fa";
import { toast } from "react-toastify";
import { appointmentSchema } from "../utils/validators.js";
import { useServices } from "../hooks/useServices.js";
import { useMasters } from "../hooks/useMasters.js";
import { useAppointments } from "../hooks/useAppointments.js";
import { useAuth } from "../hooks/useAuth.js";
import api from "../services/api.js";
import Button from "./Button.jsx";
import FormInput from "./FormInput.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

const AppointmentForm = () => {
  const { user } = useAuth();
  const { services = [] } = useServices();
  const { masters = [] } = useMasters();
  const { addAppointment } = useAppointments();

  const [selectedService, setSelectedService] = useState("");
  const [selectedMaster, setSelectedMaster] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const today = dayjs().format("YYYY-MM-DD");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      date: "",
      time: "",
    },
  });

  const selectedDate = watch("date");

  const selectedServiceData = useMemo(
    () => services.find((item) => String(item.id) === String(selectedService)),
    [services, selectedService]
  );

  const selectedMasterData = useMemo(
    () => masters.find((item) => String(item.id) === String(selectedMaster)),
    [masters, selectedMaster]
  );

  const loadSlots = async (date, masterId) => {
    if (!date || !masterId) {
      setAvailableSlots([]);
      return;
    }

    setLoadingSlots(true);

    try {
      const settingsResponse = await api.get("/settings/1");
      const {
        workStart = "09:00",
        workEnd = "21:00",
        slotInterval = 60,
      } = settingsResponse.data || {};

      const allSlots = [];
      let current = dayjs(`${date} ${workStart}`);
      const end = dayjs(`${date} ${workEnd}`);

      while (current.isBefore(end)) {
        allSlots.push(current.format("HH:mm"));
        current = current.add(slotInterval, "minute");
      }

      const appointmentsResponse = await api.get("/appointments", {
        params: { masterId, date },
      });

      const occupiedSlots = (appointmentsResponse.data || [])
        .filter((appointment) => appointment.status !== "cancelled")
        .map((appointment) => appointment.time);

      const freeSlots = allSlots.filter((slot) => !occupiedSlots.includes(slot));
      setAvailableSlots(freeSlots);
    } catch {
      setAvailableSlots([]);
      toast.error("Не удалось загрузить свободное время");
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    setValue("time", "");
    if (selectedDate && selectedMaster) {
      loadSlots(selectedDate, selectedMaster);
    } else {
      setAvailableSlots([]);
    }
  }, [selectedDate, selectedMaster, setValue]);

  const onSubmit = async (data) => {
    if (!user) {
      toast.error("Войдите в аккаунт, чтобы оформить запись");
      return;
    }

    if (!selectedService || !selectedMaster || !data.date || !data.time) {
      toast.error("Пожалуйста, заполните все поля формы");
      return;
    }

    const newAppointment = {
      userId: user.id,
      serviceId: selectedService,
      masterId: selectedMaster,
      date: data.date,
      time: data.time,
      status: "pending",
    };

    try {
      const response = await api.post("/appointments", newAppointment);
      addAppointment(response.data);
      toast.success("Запись успешно создана");
      reset({ date: "", time: "" });
      setSelectedService("");
      setSelectedMaster("");
      setAvailableSlots([]);
    } catch {
      toast.error("Не удалось создать запись. Попробуйте ещё раз");
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[0.72fr_0.28fr] gap-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
            <FaCut className="text-accent" />
              Услуга
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full px-4 py-4 rounded-2xl border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="">Выберите услугу</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
              <FaUserTie className="text-accent" />
              Мастер
            </label>
            <select
              value={selectedMaster}
              onChange={(e) => setSelectedMaster(e.target.value)}
              className="w-full px-4 py-4 rounded-2xl border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="">Выберите мастера</option>
              {masters.map((master) => (
                <option key={master.id} value={master.id}>
                  {master.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
              <FaCalendarAlt className="text-accent" />
              Дата визита
            </label>
            <FormInput
              type="date"
              min={today}
              {...register("date")}
              error={errors.date}
            />
          </div>

          <div className="bg-rose-50 border border-pink-100 rounded-3xl p-5">
            <label className="flex items-center gap-2 text-sm font-semibold text-textDark mb-3">
              <FaClock className="text-accent" />
              Время
            </label>

            {loadingSlots ? (
              <div className="h-[56px] rounded-2xl border border-pink-100 bg-white flex items-center justify-center">
                <LoadingSpinner />
              </div>
            ) : (
              <select
                {...register("time")}
                className="w-full px-4 py-4 rounded-2xl border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-accent/30"
                disabled={!selectedMaster || !selectedDate || availableSlots.length === 0}
              >
                <option value="">
                  {!selectedMaster || !selectedDate
                    ? "Сначала выберите мастера и дату"
                    : availableSlots.length === 0
                    ? "Нет свободного времени"
                    : "Выберите время"}
                </option>
                {availableSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            )}

            {errors.time && (
              <p className="text-red-500 text-sm mt-2">{errors.time.message}</p>
            )}
          </div>
        </div>

        <div className="bg-white border border-pink-100 rounded-[32px] p-6 shadow-sm">
          <h3 className="text-2xl font-bold text-textDark mb-4">
            Подтверждение записи
          </h3>

          <p className="text-gray-600 leading-7">
            Перед отправкой формы проверьте выбранную услугу, мастера, дату и
            время. После оформления записи вы сможете связаться с салоном для
            уточнения деталей, если это потребуется.
          </p>

          <div className="mt-6">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Оформление записи..." : "Подтвердить запись"}
            </Button>
          </div>
        </div>
      </form>

      <div className="bg-gradient-to-br from-white to-rose-50 border border-pink-100 rounded-[32px] p-6 md:p-8 shadow-sm h-fit">
        <h3 className="text-2xl font-bold text-textDark mb-5">
          Ваш выбор
        </h3>

        <div className="space-y-4">
          <div className="rounded-2xl border border-pink-100 bg-white p-4">
            <p className="text-sm text-gray-500 mb-1">Услуга</p>
            <p className="text-textDark font-semibold">
              {selectedServiceData?.name || "Услуга пока не выбрана"}
            </p>
            {selectedServiceData?.price && (
              <p className="text-sm text-gray-600 mt-2">
                Стоимость: {selectedServiceData.price} ₽
              </p>
            )}
            {selectedServiceData?.duration && (
              <p className="text-sm text-gray-600">
                Длительность: {selectedServiceData.duration} мин
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-4">
            <p className="text-sm text-gray-500 mb-1">Мастер</p>
            <p className="text-textDark font-semibold">
              {selectedMasterData?.name || "Мастер пока не выбран"}
            </p>
            {selectedMasterData?.specialty && (
              <p className="text-sm text-gray-600 mt-2">
                Специализация: {selectedMasterData.specialty}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-pink-100 bg-white p-4">
            <p className="text-sm text-gray-500 mb-1">Дата и время</p>
            <p className="text-textDark font-semibold">
              {selectedDate
                ? `${selectedDate}${watch("time") ? `, ${watch("time")}` : ""}`
                : "Дата и время ещё не выбраны"}
            </p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-pink-100">
          <p className="text-gray-600 leading-7 text-sm">
            Если нужного времени нет в списке, попробуйте выбрать другого мастера
            или другую дату. Свободные слоты обновляются автоматически после выбора.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;