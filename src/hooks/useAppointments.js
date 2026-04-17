import { useEffect, useState, useCallback } from "react";
import api from "../services/api.js";

export const useAppointments = (params = {}) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/appointments", { params });
      setAppointments(res.data || []);
    } catch {
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const addAppointment = (appointment) => {
    setAppointments((prev) => [...prev, appointment]);
  };

  const cancelAppointment = async (id) => {
    const target = appointments.find((a) => a.id === id);
    if (!target) return;

    const updated = { ...target, status: "cancelled" };

    await api.put(`/appointments/${id}`, updated);

    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? updated : a))
    );
  };

  return {
    appointments,
    loading,
    loadAppointments,
    addAppointment,
    cancelAppointment,
  };
};