import { FaStar } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all border border-pink-100 p-6 flex flex-col h-full">
      <div className="flex items-center gap-1 text-yellow-500 mb-3">
        {[...Array(review.rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className="text-gray-600 leading-7 flex-grow">
        {review.text}
      </p>

      <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
        <span className="font-medium">
          {review.author || "Клиент салона"}
        </span>

        <span>{review.date}</span>
      </div>
    </div>
  );
};

export default ReviewCard;