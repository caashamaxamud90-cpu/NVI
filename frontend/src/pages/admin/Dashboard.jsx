import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Package, ShoppingBag, Users, Wallet } from 'lucide-react';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Stat = ({ label, value, icon: Icon }) => (
  <div className="rounded-xl bg-white p-5 shadow-soft">
    <div className="flex items-center justify-between">
      <p className="text-sm text-nvi-muted">{label}</p>
      <Icon className="h-4 w-4 text-nvi-blue" />
    </div>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/admin/stats'), api.get('/analytics?days=14')])
      .then(([s, a]) => {
        setStats(s.data.stats);
        setAnalytics(a.data.analytics);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total Revenue" value={`$${Number(stats.totalRevenue).toFixed(2)}`} icon={Wallet} />
        <Stat label="Total Orders" value={stats.totalOrders} icon={ShoppingBag} />
        <Stat label="Total Products" value={stats.totalProducts} icon={Package} />
        <Stat label="Total Customers" value={stats.totalCustomers} icon={Users} />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <Stat label="Pending Orders" value={stats.pendingOrders} icon={ShoppingBag} />
        <Stat label="Completed Orders" value={stats.completedOrders} icon={ShoppingBag} />
        <Stat label="Low Stock Products" value={stats.lowStockProducts} icon={Package} />
      </div>

      <div className="mt-8 rounded-xl bg-white p-5 shadow-soft">
        <h2 className="font-semibold">Sales (Last 14 Days)</h2>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics?.chartData || []}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B6BFF" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#1B6BFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8ECF4" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#1B6BFF" fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
