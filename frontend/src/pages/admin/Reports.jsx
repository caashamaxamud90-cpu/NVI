import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import api, { resolveImage } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Reports = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/analytics?days=30')
      .then((res) => setAnalytics(res.data.analytics))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Sales Reports</h1>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-soft">
          <p className="text-sm text-nvi-muted">Period Revenue</p>
          <p className="text-2xl font-semibold">${Number(analytics.periodRevenue).toFixed(2)}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-soft">
          <p className="text-sm text-nvi-muted">Period Orders</p>
          <p className="text-2xl font-semibold">{analytics.periodOrders}</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-white p-5 shadow-soft">
        <h2 className="font-semibold">Orders by Status</h2>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.statusBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF4" />
              <XAxis dataKey="_id" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#1B6BFF" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-5 shadow-soft">
          <h2 className="font-semibold">Top Products</h2>
          <div className="mt-3 space-y-2">
            {analytics.topProducts.map((p) => (
              <div key={p._id} className="flex justify-between text-sm">
                <span>{p.name}</span>
                <span className="text-nvi-muted">
                  {p.sold} sold · ${Number(p.revenue).toFixed(0)}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-soft">
          <h2 className="font-semibold">Low Stock</h2>
          <div className="mt-3 space-y-2">
            {analytics.lowStock.map((p) => (
              <div key={p._id} className="flex items-center gap-3 text-sm">
                <img src={resolveImage(p.images?.[0])} alt="" className="h-8 w-8 rounded object-cover" />
                <span className="flex-1">{p.name}</span>
                <span className="text-red-500">{p.stock} left</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
