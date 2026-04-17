import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema } from "../utils/validators.js";
import api from "../services/api.js";
import { toast } from "react-toastify";
import Button from "../components/Button.jsx";
import FormInput from "../components/FormInput.jsx";
import { useEffect, useState } from "react";

const Settings = () => {
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(settingsSchema),
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await api.get("/settings/1");
        reset(res.data);
      } catch {
        toast.error("Ошибка загрузки настроек");
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const onSubmit = async (data) => {
    try {
      await api.put("/settings/1", data);
      toast.success("Настройки успешно обновлены");
    } catch {
      toast.error("Ошибка сохранения настроек");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Загрузка настроек...
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold mb-8">
        Настройки салона
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 bg-white p-6 rounded-3xl shadow-md border border-gray-100"
      >
        <FormInput
          label="Время начала работы"
          type="time"
          {...register("workStart")}
          error={errors.workStart}
        />

        <FormInput
          label="Время окончания работы"
          type="time"
          {...register("workEnd")}
          error={errors.workEnd}
        />

        <FormInput
          label="Интервал слотов (минуты)"
          type="number"
          {...register("slotInterval")}
          error={errors.slotInterval}
        />

        <Button type="submit" className="w-full">
          Сохранить настройки
        </Button>
      </form>
    </div>
  );
};

export default Settings;