import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice.js";
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa";

const AdminHeader = () => {
  const dispatch = useDispatch();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Beauty Bliss
        </h1>
        <p className="text-sm text-gray-500">
          Панель управления салоном
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-gray-700">
          <FaUserCircle className="text-xl" />
          <span className="font-medium">Администратор</span>
        </div>

        <button
          onClick={() => dispatch(logout())}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
        >
          <FaSignOutAlt />
          Выход
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;