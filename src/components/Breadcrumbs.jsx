import { Link, useLocation } from "react-router-dom";

const routeNames = {
  about: "О салоне",
  services: "Услуги",
  masters: "Мастера",
  booking: "Онлайн-запись",
  reviews: "Отзывы",
  contacts: "Контакты",
  login: "Вход",
  register: "Регистрация",
  profile: "Профиль",
  admin: "Админ-панель",
};

const formatSegment = (segment) => {
  return routeNames[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
};

const Breadcrumbs = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);

  if (paths.length === 0) {
    return null;
  }

  return (
    <nav className="py-5 text-sm md:text-base" aria-label="Хлебные крошки">
      <div className="flex flex-wrap items-center gap-2 text-gray-500">
        <Link to="/" className="hover:text-accent transition-colors">
          Главная
        </Link>

        {paths.map((path, index) => {
          const to = `/${paths.slice(0, index + 1).join("/")}`;
          const isLast = index === paths.length - 1;

          return (
            <span key={to} className="flex items-center gap-2">
              <span className="text-gray-400">/</span>
              {isLast ? (
                <span className="text-textDark font-medium">{formatSegment(path)}</span>
              ) : (
                <Link to={to} className="hover:text-accent transition-colors">
                  {formatSegment(path)}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumbs;