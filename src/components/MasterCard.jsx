import { FaStar } from "react-icons/fa";

const MasterCard = ({ master, showDetails = false }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-pink-100 flex flex-col">
      {master.photo && (
        <div className="h-64 overflow-hidden">
          <img
            src={master.photo}
            alt={master.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-6 flex flex-col gap-3">
        <h3 className="text-xl font-semibold text-textDark">
          {master.name}
        </h3>

        <p className="text-sm text-gray-600">
          Специализация: {master.specialty}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Опыт: {master.experience} лет</span>

          <span className="flex items-center gap-1 text-yellow-500 font-semibold">
            <FaStar />
            {master.rating}
          </span>
        </div>

        {showDetails && (
          <p className="text-gray-600 text-sm leading-6 mt-2">
            Профессиональный мастер с большим опытом работы, внимательным
            отношением к деталям и индивидуальным подходом к каждому клиенту.
          </p>
        )}
      </div>
    </div>
  );
};

export default MasterCard;