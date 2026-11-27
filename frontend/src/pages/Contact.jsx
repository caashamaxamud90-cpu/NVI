import { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const onSubmit = (e) => {
    e.preventDefault();
    toast.success('Fariintaada waa la helay. Waan kuu soo jawaabi doonaa.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Nala Soo Xiriir</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-soft">
          <p className="text-nvi-muted">Iimayl: support@nvi.shop</p>
          <p className="mt-2 text-nvi-muted">Taleefan: +252 61 000 0000</p>
          <p className="mt-2 text-nvi-muted">Cinwaan: Muqdisho, Soomaaliya</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-3 rounded-xl bg-white p-6 shadow-soft">
          <input
            required
            className="input-field"
            placeholder="Magaca"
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
          <textarea
            required
            className="input-field min-h-[140px]"
            placeholder="Fariintaada"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button type="submit" className="btn-primary">
            Dir Fariinta
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
