import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    api
      .get('/orders/admin/all')
      .then((res) => setOrders(res.data.orders))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, orderStatus) => {
    try {
      await api.put(`/orders/${id}/status`, { orderStatus });
      toast.success('Order updated');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Orders</h1>
      <div className="mt-6 space-y-3">
        {orders.map((o) => (
          <div key={o._id} className="rounded-xl bg-white p-4 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{o.orderNumber}</p>
                <p className="text-sm text-nvi-muted">
                  {o.user?.name} · {o.user?.email}
                </p>
                <p className="text-sm">${Number(o.total).toFixed(2)} · {o.paymentMethod}</p>
              </div>
              <select
                className="input-field max-w-[180px]"
                value={o.orderStatus}
                onChange={(e) => updateStatus(o._id, e.target.value)}
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
