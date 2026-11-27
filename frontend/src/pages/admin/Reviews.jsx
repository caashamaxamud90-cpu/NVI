import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    api
      .get('/reviews/admin/all')
      .then((res) => setReviews(res.data.reviews))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const toggle = async (id) => {
    try {
      await api.put(`/reviews/${id}/toggle`);
      toast.success('Review updated');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete review?')) return;
    try {
      await api.delete(`/reviews/${id}`);
      toast.success('Deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Reviews</h1>
      <div className="mt-6 space-y-3">
        {reviews.map((r) => (
          <div key={r._id} className="rounded-xl bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium">
                  {r.product?.name} · {r.rating}★
                </p>
                <p className="text-sm text-nvi-muted">
                  {r.user?.name}: {r.comment}
                </p>
                <p className="text-xs text-nvi-muted">{r.isApproved ? 'Approved' : 'Hidden'}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="text-sm text-nvi-blue" onClick={() => toggle(r._id)}>
                  Toggle
                </button>
                <button type="button" className="text-sm text-red-500" onClick={() => remove(r._id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
