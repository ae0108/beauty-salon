import { motion } from "framer-motion";
import { useMemo } from "react";
import dayjs from "dayjs";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaStar, FaRegCommentDots } from "react-icons/fa";
import { toast } from "react-toastify";
import ReviewCard from "../components/ReviewCard.jsx";
import Button from "../components/Button.jsx";
import { useReviews } from "../hooks/useReviews.js";
import { useAuth } from "../hooks/useAuth.js";
import { reviewSchema } from "../utils/validators.js";
import api from "../services/api.js";

const Reviews = () => {
  const { reviews = [], loading, addReview } = useReviews();
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      text: "",
      rating: 5,
    },
  });

  const ratingValue = watch("rating");

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const onSubmit = async (data) => {
    if (!user) {
      toast.error("Войдите в аккаунт, чтобы оставить отзыв");
      return;
    }

    const newReview = {
      ...data,
      rating: Number(data.rating),
      userId: user.id,
      author: user.name || "Клиент салона",
      date: dayjs().format("YYYY-MM-DD"),
    };

    try {
      const response = await api.post("/reviews", newReview);
      addReview(response.data);
      toast.success("Спасибо! Ваш отзыв успешно добавлен");
      reset({ text: "", rating: 5 });
    } catch {
      toast.error("Не удалось отправить отзыв. Попробуйте ещё раз");
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton height={220} borderRadius={24} />
        <Skeleton count={6} height={240} borderRadius={24} />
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
        <div className="max-w-3xl">
          <span className="text-accent font-semibold uppercase tracking-wider text-sm">
            Отзывы клиентов
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-textDark mt-3">
            Нам доверяют, и это видно по впечатлениям гостей
          </h1>
          <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
            Для нас важно не только качество процедур, но и общее впечатление от
            визита: атмосфера, сервис, комфорт и отношение мастера. Именно поэтому
            мы ценим каждый отзыв и стараемся делать салон ещё лучше.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="text-3xl font-bold text-accent">{reviews.length}+</div>
            <p className="text-gray-600 mt-2">реальных отзывов от клиентов</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="flex items-center gap-2 text-3xl font-bold text-accent">
              <FaStar className="text-yellow-500 text-2xl" />
              {averageRating}
            </div>
            <p className="text-gray-600 mt-2">средняя оценка качества сервиса</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100">
            <div className="text-3xl font-bold text-accent">100%</div>
            <p className="text-gray-600 mt-2">внимания к пожеланиям клиента</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr] gap-8">
        <div className="space-y-6">
          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-[32px] p-10 text-center shadow-md border border-pink-100">
              <h2 className="text-2xl font-bold text-textDark">Пока нет отзывов</h2>
              <p className="text-gray-600 mt-3 leading-7 max-w-2xl mx-auto">
                Здесь будут отображаться отзывы клиентов после первых публикаций.
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-md border border-pink-100 h-fit">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-pink-100 text-accent flex items-center justify-center">
              <FaRegCommentDots />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-textDark">Оставить отзыв</h2>
              <p className="text-gray-500 text-sm">
                Поделитесь впечатлением о визите в салон
              </p>
            </div>
          </div>

          {user ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block mb-2 text-sm font-medium text-textDark">
                  Ваш отзыв
                </label>
                <textarea
                  {...register("text")}
                  rows={6}
                  placeholder="Расскажите, что вам особенно понравилось: работа мастера, атмосфера, сервис или результат процедуры"
                  className="w-full p-4 border border-pink-100 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
                {errors.text && (
                  <p className="text-red-500 text-sm mt-2">{errors.text.message}</p>
                )}
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-textDark">
                  Оценка
                </label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  {...register("rating")}
                  className="w-full p-4 border border-pink-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
                <div className="flex items-center gap-1 text-yellow-500 mt-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={Number(ratingValue) >= star ? "opacity-100" : "opacity-30"}
                    />
                  ))}
                </div>
                {errors.rating && (
                  <p className="text-red-500 text-sm mt-2">{errors.rating.message}</p>
                )}
              </div>

              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Отправка..." : "Отправить отзыв"}
              </Button>
            </form>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600 leading-7">
                Чтобы оставить отзыв, войдите в аккаунт. После авторизации вы
                сможете поделиться впечатлением о посещении салона и помочь другим
                клиентам сделать правильный выбор.
              </p>
              <a
                href="/login"
                className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition-all"
              >
                Войти в аккаунт
              </a>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Reviews;