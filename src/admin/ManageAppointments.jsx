import Table from './Table.jsx';
import { useAppointments } from '../hooks/useAppointments.js';
import Button from '../components/Button.jsx';
import { toast } from 'react-toastify';

const ManageAppointments = () => {
  const { appointments, updateAppointment } = useAppointments();

  const handleConfirm = (id) => {
    updateAppointment(id, { status: 'confirmed' });
    toast.success('Запись подтверждена');
  };

  const handleCancel = (id) => {
    if (window.confirm('Отменить запись?')) {
      updateAppointment(id, { status: 'cancelled' });
      toast.success('Запись отменена');
    }
  };

  return (
    <div>
      <h1 className="text-3xl mb-6">Управление записями</h1>
      <Table 
        data={appointments} 
        columns={['userId', 'serviceId', 'masterId', 'date', 'time', 'status']} 
        actions={(row) => (
          <>
            {row.status === 'pending' && <Button onClick={() => handleConfirm(row.id)} className="bg-green-500 mr-2">Подтвердить</Button>}
            {row.status !== 'cancelled' && <Button onClick={() => handleCancel(row.id)} className="bg-red-500">Отменить</Button>}
          </>
        )} 
      />
    </div>
  );
};

export default ManageAppointments;