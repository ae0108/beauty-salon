import { useState } from 'react';
import Table from './Table.jsx';
import Modal from '../components/Modal.jsx';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { serviceSchema } from '../utils/validators.js';
import { useServices } from '../hooks/useServices.js';
import Button from '../components/Button.jsx';
import FormInput from '../components/FormInput.jsx';
import { toast } from 'react-toastify';

const ManageServices = () => {
  const { services, addService, updateService, deleteService } = useServices();
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(serviceSchema),
  });

  const onSubmit = async (data) => {
    try {
      const preparedData = {
        ...data,
        price: Number(data.price),
        duration: Number(data.duration),
      };

      if (editingService) {
        await updateService(editingService.id, preparedData);
        toast.success('Услуга обновлена');
      } else {
        await addService(preparedData);
        toast.success('Услуга добавлена');
      }

      setModalOpen(false);
      setEditingService(null);
      reset();
    } catch (error) {
      toast.error('Ошибка сохранения услуги');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    reset({
      ...service,
      price: service.price,
      duration: service.duration,
    });
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить услугу?')) return;

    try {
      await deleteService(id);
      toast.success('Услуга удалена');
    } catch (error) {
      toast.error('Ошибка удаления услуги');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Управление услугами</h1>
        <Button
          onClick={() => {
            setEditingService(null);
            reset({
              name: '',
              price: '',
              duration: '',
              description: '',
            });
            setModalOpen(true);
          }}
        >
          Добавить услугу
        </Button>
      </div>

      <Table
        data={services}
        columns={['name', 'price', 'duration', 'description']}
        actions={(row) => (
          <div className="flex gap-2">
            <Button onClick={() => handleEdit(row)} className="bg-blue-500">
              Редактировать
            </Button>
            <Button onClick={() => handleDelete(row.id)} className="bg-red-500">
              Удалить
            </Button>
          </div>
        )}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingService(null);
          reset();
        }}
      >
        <h2 className="text-2xl font-bold mb-4">
          {editingService ? 'Редактировать услугу' : 'Добавить услугу'}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label="Название"
            {...register('name')}
            error={errors.name}
          />

          <FormInput
            label="Цена"
            type="number"
            {...register('price', { valueAsNumber: true })}
            error={errors.price}
          />

          <FormInput
            label="Длительность (мин)"
            type="number"
            {...register('duration', { valueAsNumber: true })}
            error={errors.duration}
          />

          <FormInput
            label="Описание"
            {...register('description')}
            error={errors.description}
          />

          <Button type="submit">Сохранить</Button>
        </form>
      </Modal>
    </div>
  );
};

export default ManageServices;