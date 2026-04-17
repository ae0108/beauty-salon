import StatCard from "./StatCard.jsx";
import Table from "./Table.jsx";
import { useUsers } from "../hooks/useUsers.js";
import { useAppointments } from "../hooks/useAppointments.js";
import { useServices } from "../hooks/useServices.js";
import { useMasters } from "../hooks/useMasters.js";

const Dashboard = () => {
  const { users = [] } = useUsers();
  const { appointments = [] } = useAppointments();
  const { services = [] } = useServices();
  const { masters = [] } = useMasters();

  const totalUsers = users.length;
  const totalAppointments = appointments.length;
  const totalServices = services.length;
  const totalMasters = masters.length;

  const popularService =
    services.length > 0
      ? services.reduce((prev, curr) =>
          prev.popularity > curr.popularity ? prev : curr
        ).name
      : "Нет данных";

  const latestAppointments = appointments.slice(-5).reverse();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Панель администратора
        </h1>

        <p className="text-gray-500 mt-2">
          Управление салоном, услугами, мастерами и клиентами
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Пользователи" value={totalUsers} />
        <StatCard title="Записи" value={totalAppointments} />
        <StatCard title="Услуги" value={totalServices} />
        <StatCard title="Мастера" value={totalMasters} />
      </div>

      <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6">
        <h2 className="text-2xl font-semibold mb-4">
          Последние записи
        </h2>

        <Table
          data={latestAppointments}
          columns={[
            "userId",
            "date",
            "time",
            "serviceId",
            "masterId",
            "status",
          ]}
        />
      </div>

      <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6">
        <h2 className="text-2xl font-semibold">
          Популярная услуга
        </h2>

        <p className="text-lg mt-2 text-gray-700">
          {popularService}
        </p>
      </div>
    </div>
  );
};

export default Dashboard;