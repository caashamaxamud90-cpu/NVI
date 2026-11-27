import { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    country: user?.address?.country || '',
    zipCode: user?.address?.zipCode || '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        address: {
          street: form.street,
          city: form.city,
          state: form.state,
          country: form.country,
          zipCode: form.zipCode,
        },
      };
      if (form.password) payload.password = form.password;
      await updateProfile(payload);
      toast.success('Akoonka waa la cusboonaysiiyay');
      setForm((f) => ({ ...f, password: '' }));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addressLabels = {
    street: 'Waddada',
    city: 'Magaalada',
    state: 'Gobolka',
    country: 'Dalka',
    zipCode: 'Koodhka boostada',
  };

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Akoonkayga</h1>
      <form onSubmit={onSubmit} className="mt-8 max-w-2xl space-y-3 rounded-xl bg-white p-6 shadow-soft">
        <input className="input-field" value={user?.email || ''} disabled />
        <input
          className="input-field"
          required
          placeholder="Magaca"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input-field"
          placeholder="Taleefanka"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {['street', 'city', 'state', 'country', 'zipCode'].map((field) => (
            <input
              key={field}
              className={`input-field ${field === 'street' ? 'sm:col-span-2' : ''}`}
              placeholder={addressLabels[field]}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            />
          ))}
        </div>
        <input
          type="password"
          className="input-field"
          placeholder="Furaha sirta cusub (ikhtiyaari)"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Waa la kaydinayaa...' : 'Kaydi Isbeddelka'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
