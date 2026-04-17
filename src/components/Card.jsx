import { motion } from "framer-motion";

const Card = ({
  title,
  description,
  image,
  className = "",
  children,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`bg-white rounded-3xl shadow-md hover:shadow-xl border border-pink-100 overflow-hidden ${className}`}
    >
      {image && (
        <div className="w-full h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      )}

      <div className="p-6">
        {title && (
          <h3 className="text-xl font-semibold text-textDark mb-3">
            {title}
          </h3>
        )}

        {description && (
          <p className="text-gray-600 leading-7">
            {description}
          </p>
        )}

        {children && <div className="mt-4">{children}</div>}
      </div>
    </motion.div>
  );
};

export default Card;