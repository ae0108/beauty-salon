import { useState } from 'react';
import Table from './Table.jsx';
import { useUsers } from '../hooks/useUsers.js'; // предполагаем, что хук создан
import Button from '../components/Button.jsx';
import { toast } from 'react-toastify';

const ManageUsers = () => {
  const { users, updateUser, deleteUser } = useUsers();

  const handleToggleRole = async (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      await updateUser(user.id, { ...user, role: newRole });
      toast.success(`Роль изменена на ${newRole}`);
    } catch {
      toast.error('Ошибка изменения роли');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить пользователя?')) return;
    try {
      await deleteUser(id);
      toast.success('Пользователь удалён');
    } catch {
      toast.error('Ошибка удаления');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Управление пользователями</h1>

      <Table
        data={users}
        columns={['name', 'email', 'role', 'createdAt']}
        actions={(row) => (
          <>
            <button
              onClick={() => handleToggleRole(row)}
              className="text-purple-600 hover:underline mr-3"
            >
              {row.role === 'admin' ? 'Сделать пользователем' : 'Сделать админом'}
            </button>
            <button
              onClick={() => handleDelete(row.id)}
              className="text-red-600 hover:underline"
            >
              Удалить
            </button>
          </>
        )}
      />
    </div>
  );
};

export default ManageUsers;