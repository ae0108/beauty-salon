import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setServices,
  addService,
  updateService,
  deleteService,
} from "../store/slices/servicesSlice";
import api from "../services/api";

export const useServices = (params = {}) => {
  const dispatch = useDispatch();
  const { list: services, loading } = useSelector((s) => s.services);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/services", { params });
      dispatch(setServices(res.data));
    };

    load();
  }, [dispatch, JSON.stringify(params)]);

  const add = async (data) => {
    const res = await api.post("/services", data);
    dispatch(addService(res.data));
  };

  const update = async (id, data) => {
    const res = await api.put(`/services/${id}`, data);
    dispatch(updateService(res.data));
  };

  const remove = async (id) => {
    await api.delete(`/services/${id}`);
    dispatch(deleteService(id));
  };

  return {
    services,
    loading,
    addService: add,
    updateService: update,
    deleteService: remove,
  };
};