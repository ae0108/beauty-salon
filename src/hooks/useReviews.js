import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setReviews,
  addReview,
  updateReview,
  deleteReview,
} from "../store/slices/reviewsSlice";
import api from "../services/api";

export const useReviews = () => {
  const dispatch = useDispatch();
  const { list: reviews, loading } = useSelector((s) => s.reviews);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/reviews");
      dispatch(setReviews(res.data));
    };

    load();
  }, [dispatch]);

  const add = async (data) => {
    const res = await api.post("/reviews", data);
    dispatch(addReview(res.data));
  };

  const update = async (id, data) => {
    const res = await api.put(`/reviews/${id}`, data);
    dispatch(updateReview(res.data));
  };

  const remove = async (id) => {
    await api.delete(`/reviews/${id}`);
    dispatch(deleteReview(id));
  };

  return {
    reviews,
    loading,
    addReview: add,
    updateReview: update,
    deleteReview: remove,
  };
};