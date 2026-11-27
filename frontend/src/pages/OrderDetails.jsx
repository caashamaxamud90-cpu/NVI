import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { resolveImage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!order) {
    return (
      <div className="section-pad py-20 text-center">
        <p>Dalabka lama helin.</p>
        <Link to="/orders" className="btn-primary mt-4">
          Dib u noqo
        </Link>
      </div>
    );
  }

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Dalabka {order.orderNumber}</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-soft">
          <h2 className="font-semibold">Alaabta</h2>
          <div className="mt-4 space-y-3">
            {order.items.map((item) => (
              <div key={item._id || item.product} className="flex gap-3">
                <img src={resolveImage(item.image)} alt="" className="h-16 w-16 rounded-md object-cover" />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-nvi-muted">
                    {item.quantity} × ${Number(item.price).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-xl bg-white p-6 shadow-soft">
            <h2 className="font-semibold">Xaaladda</h2>
            <p className="mt-2 capitalize text-nvi-blue">{order.orderStatus}</p>
            <p className="text-sm text-nvi-muted">Lacag-bixin: {order.paymentStatus}</p>
            <p className="text-sm text-nvi-muted">Habka: {order.paymentMethod}</p>
            {order.trackingNumber && <p className="mt-2 text-sm">Raadraac: {order.trackingNumber}</p>}
            <div className="mt-4 space-y-2 border-t border-nvi-slate/10 pt-4">
              {order.statusHistory?.map((s, i) => (
                <div key={i} className="text-sm">
                  <p className="font-medium capitalize">{s.status}</p>
                  <p className="text-nvi-muted">
                    {s.note} · {new Date(s.at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-soft">
            <h2 className="font-semibold">Wadarta</h2>
            <div className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Wadarta hoose</span>
                <span>${Number(order.subtotal).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Gaarsiinta</span>
                <span>${Number(order.shippingFee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Qiimo dhimis</span>
                <span>-${Number(order.discount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Wadarta guud</span>
                <span>${Number(order.total).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
