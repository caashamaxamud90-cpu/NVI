import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Furayaasha sirta isma mid aha');
    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      toast.success('Akoonka waa la sameeyay');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-pad flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-soft">
        <div className="flex items-center gap-3">
          <img src="/nvi-logo.jpg" alt="NVI" className="h-12 w-12 rounded-xl object-cover" />
          <p className="font-display text-4xl">NVI</p>
        </div>
        <h1 className="mt-2 text-xl font-semibold">Samee akoon cusub</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input
            required
            className="input-field"
            placeholder="Magaca oo buuxa"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            required
            className="input-field"
            placeholder="Iimaylka"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Taleefanka"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            type="password"
            required
            minLength={6}
            className="input-field"
            placeholder="Furaha sirta"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            type="password"
            required
            className="input-field"
            placeholder="Xaqiiji furaha sirta"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Waa la sameynayaa...' : 'Samee Akoon'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-nvi-muted">
          Akoon ma haysataa?{' '}
          <Link to="/login" className="font-semibold text-nvi-blue">
            Gal
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
