import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    api
      .get('/payments')
      .then((res) => setPayments(res.data.payments))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const verify = async (id, status) => {
    try {
      await api.put(`/payments/${id}/verify`, { status });
      toast.success(`Payment marked ${status}`);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Payments</h1>
      <div className="mt-6 space-y-3">
        {payments.map((p) => (
          <div key={p._id} className="rounded-xl bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{p.order?.orderNumber || 'Order'}</p>
                <p className="text-sm text-nvi-muted">
                  {p.user?.name} · {p.method} · ${Number(p.amount).toFixed(2)}
                </p>
                <p className="text-xs text-nvi-muted">
                  Ref: {p.transactionReference || '-'} · Status: {p.status}
                </p>
              </div>
              {p.status === 'awaiting_verification' && (
                <div className="flex gap-2">
                  <button type="button" className="btn-primary py-2 text-xs" onClick={() => verify(p._id, 'verified')}>
                    Verify
                  </button>
                  <button type="button" className="btn-secondary py-2 text-xs" onClick={() => verify(p._id, 'failed')}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Payments;
