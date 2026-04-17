import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaCog,
  FaUsers,
  FaCalendar,
  FaServicestack,
  FaStar,
} from "react-icons/fa";

const AdminSidebar = () => {
  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-xl transition";

  const active =
    "bg-white text-accent font-semibold";

  const normal =
    "text-white hover:bg-white/20";

  return (
    <aside className="bg-accent text-white w-64 p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-10">
        Админ панель
      </h2>

      <nav className="flex flex-col gap-2">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/services"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaServicestack />
          Услуги
        </NavLink>

        <NavLink
          to="/admin/masters"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaUsers />
          Мастера
        </NavLink>

        <NavLink
          to="/admin/appointments"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaCalendar />
          Записи
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaUsers />
          Пользователи
        </NavLink>

        <NavLink
          to="/admin/reviews"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaStar />
          Отзывы
        </NavLink>

        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? active : normal}`
          }
        >
          <FaCog />
          Настройки
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;