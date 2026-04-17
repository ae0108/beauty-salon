const StatCard = ({ title, value }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-3xl">{value}</p>
    </div>
  );
};

export default StatCard;