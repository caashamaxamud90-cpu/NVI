import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

const statusSo = {
  pending: 'Sugaya',
  confirmed: 'La xaqiijiyay',
  processing: 'Waa la diyaarinayaa',
  shipped: 'Waa la raray',
  delivered: 'Waa la geeyay',
  cancelled: 'Waa la joojiyay',
};

const TrackOrder = () => {
  const [orderNumber, setOrderNumber] = useState('');
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.get(`/orders/track/${orderNumber.trim()}`);
      setTracking(data.tracking);
    } catch (err) {
      setTracking(null);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Raadi Dalabka</h1>
      <form onSubmit={onSubmit} className="mt-6 flex max-w-lg gap-2">
        <input
          className="input-field"
          placeholder="Geli lambarka dalabka (tusaale NVI-XXXX)"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? '...' : 'Raadi'}
        </button>
      </form>

      {tracking && (
        <div className="mt-8 max-w-lg rounded-xl bg-white p-6 shadow-soft">
          <p className="font-semibold">{tracking.orderNumber}</p>
          <p className="mt-1 text-nvi-blue">
            {statusSo[tracking.orderStatus] || tracking.orderStatus}
          </p>
          <p className="text-sm text-nvi-muted">Lacag-bixin: {tracking.paymentStatus}</p>
          {tracking.trackingNumber && (
            <p className="mt-2 text-sm">Lambarka raadraaca: {tracking.trackingNumber}</p>
          )}
          <div className="mt-4 space-y-3 border-t border-nvi-slate/10 pt-4">
            {tracking.statusHistory?.map((s, i) => (
              <div
                key={i}
                className="relative pl-4 before:absolute before:left-0 before:top-1.5 before:h-2 before:w-2 before:rounded-full before:bg-nvi-blue"
              >
                <p className="text-sm font-medium">{statusSo[s.status] || s.status}</p>
                <p className="text-xs text-nvi-muted">
                  {s.note} · {new Date(s.at).toLocaleString('so-SO')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
