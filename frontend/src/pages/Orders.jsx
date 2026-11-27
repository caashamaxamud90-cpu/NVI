import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { resolveImage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const statusSo = {
  pending: 'Sugaya',
  confirmed: 'La xaqiijiyay',
  processing: 'Waa la diyaarinayaa',
  shipped: 'Waa la raray',
  delivered: 'Waa la geeyay',
  cancelled: 'Waa la joojiyay',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders/my')
      .then((res) => setOrders(res.data.orders))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Dalabadu waa la rarayaa..." />;

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Dalabadayda</h1>
      <div className="mt-8 space-y-4">
        {orders.length === 0 && <p className="text-nvi-muted">Weli ma lihid wax dalab ah.</p>}
        {orders.map((order) => (
          <Link
            key={order._id}
            to={`/orders/${order._id}`}
            className="block rounded-xl bg-white p-5 shadow-soft transition hover:shadow-lift"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{order.orderNumber}</p>
                <p className="text-sm text-nvi-muted">{new Date(order.createdAt).toLocaleString('so-SO')}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${Number(order.total).toFixed(2)}</p>
                <p className="text-xs uppercase tracking-wide text-nvi-blue">
                  {statusSo[order.orderStatus] || order.orderStatus}
                </p>
              </div>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {order.items.slice(0, 4).map((item) => (
                <img
                  key={item._id || item.product}
                  src={resolveImage(item.image)}
                  alt={item.name}
                  className="h-14 w-14 rounded-md object-cover"
                />
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;
