import { Link } from "react-router-dom";
import { FaClock } from "react-icons/fa";

const ServiceCard = ({ service, showDetails = false }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-pink-100 flex flex-col h-full">
      {service.image && (
        <div className="h-48 overflow-hidden">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-textDark mb-2">
          {service.name}
        </h3>

        <p className="text-gray-600 text-sm leading-6 mb-4">
          {service.shortDescription ||
            "Профессиональная услуга, выполняемая опытными мастерами с использованием современных средств и качественных материалов."}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span className="font-semibold text-accent">
            {service.price} ₽
          </span>

          <span className="flex items-center gap-2">
            <FaClock />
            {service.duration} мин
          </span>
        </div>

        {showDetails && (
          <p className="text-gray-600 text-sm leading-6 mb-4">
            {service.description}
          </p>
        )}

        <Link
          to="/booking"
          className="mt-auto bg-accent text-white text-center py-3 rounded-full font-medium hover:scale-105 transition-all"
        >
          Записаться на услугу
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;