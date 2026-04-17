import Table from './Table.jsx';
import { useReviews } from '../hooks/useReviews.js';
import { toast } from 'react-toastify';

const ManageReviews = () => {
  const { reviews, deleteReview, updateReview } = useReviews();

  const handleApprove = async (review) => {
    try {
      await updateReview(review.id, { ...review, approved: true });
      toast.success('Отзыв одобрен');
    } catch {
      toast.error('Ошибка одобрения');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить отзыв навсегда?')) return;

    try {
      await deleteReview(id);
      toast.success('Отзыв удалён');
    } catch {
      toast.error('Ошибка удаления');
    }
  };

  const columns = ['text', 'rating', 'date', 'userId', 'approved'];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Управление отзывами</h1>

      <Table
        data={reviews}
        columns={columns}
        actions={(row) => (
          <>
            {!row.approved && (
              <button
                onClick={() => handleApprove(row)}
                className="text-green-600 hover:underline mr-3"
              >
                Одобрить
              </button>
            )}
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

export default ManageReviews;