import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    code: '',
    description: '',
    discountType: 'percentage',
    discountValue: '',
    minPurchase: 0,
  });

  const load = () =>
    api
      .get('/coupons')
      .then((res) => setCoupons(res.data.coupons))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post('/coupons', form);
      toast.success('Coupon created');
      setForm({ code: '', description: '', discountType: 'percentage', discountValue: '', minPurchase: 0 });
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/coupons/${id}`);
      toast.success('Deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Coupons</h1>
      <form onSubmit={create} className="mt-6 grid gap-2 rounded-xl bg-white p-4 shadow-soft sm:grid-cols-2 lg:grid-cols-5">
        <input
          required
          className="input-field"
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <select
          className="input-field"
          value={form.discountType}
          onChange={(e) => setForm({ ...form, discountType: e.target.value })}
        >
          <option value="percentage">Percentage</option>
          <option value="fixed">Fixed</option>
        </select>
        <input
          required
          type="number"
          className="input-field"
          placeholder="Value"
          value={form.discountValue}
          onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
        />
        <input
          type="number"
          className="input-field"
          placeholder="Min purchase"
          value={form.minPurchase}
          onChange={(e) => setForm({ ...form, minPurchase: e.target.value })}
        />
        <button type="submit" className="btn-primary">
          Create
        </button>
      </form>
      <div className="mt-6 space-y-2">
        {coupons.map((c) => (
          <div key={c._id} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-soft">
            <div>
              <p className="font-semibold">{c.code}</p>
              <p className="text-sm text-nvi-muted">
                {c.discountType} · {c.discountValue} · used {c.usedCount}
              </p>
            </div>
            <button type="button" onClick={() => remove(c._id)} className="text-sm text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coupons;
