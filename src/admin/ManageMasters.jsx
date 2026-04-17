import { useState } from 'react';
import Table from './Table.jsx';
import Modal from '../components/Modal.jsx';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { masterSchema } from '../utils/validators.js'; // предполагаем, что схема добавлена
import { useMasters } from '../hooks/useMasters.js';
import Button from '../components/Button.jsx';
import FormInput from '../components/FormInput.jsx';
import { toast } from 'react-toastify';

const ManageMasters = () => {
  const { masters, addMaster, updateMaster, deleteMaster } = useMasters();
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingMaster, setEditingMaster] = useState(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(masterSchema),
  });

  const onSubmit = async (data) => {
    try {
      if (editingMaster) {
        const updated = await updateMaster(editingMaster.id, data);
        toast.success('Мастер обновлён');
      } else {
        const created = await addMaster(data);
        toast.success('Мастер добавлен');
      }
      setModalOpen(false);
      reset();
    } catch (err) {
      toast.error('Ошибка сохранения мастера');
    }
  };

  const handleEdit = (master) => {
    setEditingMaster(master);
    reset(master);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить мастера?')) return;
    try {
      await deleteMaster(id);
      toast.success('Мастер удалён');
    } catch (err) {
      toast.error('Ошибка удаления');
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Управление мастерами</h1>
        <Button onClick={() => { setEditingMaster(null); reset(); setModalOpen(true); }}>
          + Добавить мастера
        </Button>
      </div>

      <Table
        data={masters}
        columns={['name', 'specialty', 'experience', 'rating', 'photo']}
        actions={(row) => (
          <>
            <button
              onClick={() => handleEdit(row)}
              className="text-blue-600 hover:underline mr-3"
            >
              Редактировать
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

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-2xl mb-4">
          {editingMaster ? 'Редактировать мастера' : 'Добавить мастера'}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput label="ФИО" {...register('name')} error={errors.name} />
          <FormInput label="Специализация" {...register('specialty')} error={errors.specialty} />
          <FormInput label="Опыт (лет)" type="number" {...register('experience', { valueAsNumber: true })} error={errors.experience} />
          <FormInput label="Рейтинг (0–5)" type="number" step="0.1" {...register('rating', { valueAsNumber: true })} error={errors.rating} />
          <FormInput label="Ссылка на фото" {...register('photo')} error={errors.photo} placeholder="https://..." />
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded">
              Отмена
            </button>
            <Button type="submit">
              Сохранить
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageMasters;