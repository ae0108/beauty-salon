const Button = ({
  children,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center px-6 py-3 rounded-full bg-black text-white font-semibold shadow-md transition-all hover:bg-gray-800 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;