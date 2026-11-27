import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success('Soo dhawoow');
      const from = location.state?.from?.pathname;
      if (user.role === 'admin') navigate(from?.startsWith('/admin') ? from : '/admin');
      else navigate(from || '/');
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
          <p className="font-display text-4xl text-nvi-black">NVI</p>
        </div>
        <h1 className="mt-2 text-xl font-semibold">Gali akoonkaaga</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input
            type="email"
            required
            className="input-field"
            placeholder="Iimaylka"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            required
            className="input-field"
            placeholder="Furaha sirta"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Waa la gelinayaa...' : 'Gal'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-nvi-muted">
          Ma lihid akoon?{' '}
          <Link to="/register" className="font-semibold text-nvi-blue">
            Samee akoon
          </Link>
        </p>
        <p className="mt-4 rounded-md bg-nvi-mist p-3 text-xs text-nvi-muted">
          Tijaabo: customer@nvi.shop / customer123 · admin@nvi.shop / admin123
        </p>
      </div>
    </div>
  );
};

export default Login;
