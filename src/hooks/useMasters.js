import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setMasters,
  addMaster,
  updateMaster,
  deleteMaster,
} from "../store/slices/mastersSlice";
import api from "../services/api";

export const useMasters = () => {
  const dispatch = useDispatch();
  const { list: masters, loading } = useSelector((s) => s.masters);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/masters");
      dispatch(setMasters(res.data));
    };

    load();
  }, [dispatch]);

  const add = async (data) => {
    const res = await api.post("/masters", data);
    dispatch(addMaster(res.data));
  };

  const update = async (id, data) => {
    const res = await api.put(`/masters/${id}`, data);
    dispatch(updateMaster(res.data));
  };

  const remove = async (id) => {
    await api.delete(`/masters/${id}`);
    dispatch(deleteMaster(id));
  };

  return {
    masters,
    loading,
    addMaster: add,
    updateMaster: update,
    deleteMaster: remove,
  };
};