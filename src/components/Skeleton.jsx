const Skeleton = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-gray-200 h-32 rounded animate-pulse mb-4"></div>
      ))}
    </>
  );
};

export default Skeleton;