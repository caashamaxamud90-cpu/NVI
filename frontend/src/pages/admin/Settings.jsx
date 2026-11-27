import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Settings = () => {
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/settings')
      .then((res) => setForm(res.data.settings))
      .finally(() => setLoading(false));
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/admin/settings', form);
      setForm(data.settings);
      toast.success('Settings saved');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading || !form) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Website Settings</h1>
      <form onSubmit={onSubmit} className="mt-6 max-w-2xl space-y-3 rounded-xl bg-white p-6 shadow-soft">
        {['siteName', 'tagline', 'contactEmail', 'contactPhone', 'address'].map((field) => (
          <input
            key={field}
            className="input-field"
            placeholder={field}
            value={form[field] || ''}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          />
        ))}
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="number"
            className="input-field"
            placeholder="Shipping fee"
            value={form.shippingFee}
            onChange={(e) => setForm({ ...form, shippingFee: Number(e.target.value) })}
          />
          <input
            type="number"
            className="input-field"
            placeholder="Free shipping threshold"
            value={form.freeShippingThreshold}
            onChange={(e) => setForm({ ...form, freeShippingThreshold: Number(e.target.value) })}
          />
        </div>
        <textarea
          className="input-field min-h-[120px]"
          placeholder="About text"
          value={form.aboutText || ''}
          onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
        />
        <button type="submit" className="btn-primary">
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default Settings;
