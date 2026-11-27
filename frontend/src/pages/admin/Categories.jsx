import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', description: '' });

  const load = () =>
    api
      .get('/categories/admin/all')
      .then((res) => setCategories(res.data.categories))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', form);
      toast.success('Category created');
      setForm({ name: '', description: '' });
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Categories</h1>
      <form onSubmit={create} className="mt-6 flex flex-wrap gap-2 rounded-xl bg-white p-4 shadow-soft">
        <input
          required
          className="input-field max-w-xs"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input-field max-w-sm"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit" className="btn-primary">
          Add
        </button>
      </form>
      <div className="mt-6 space-y-2">
        {categories.map((c) => (
          <div key={c._id} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-soft">
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-sm text-nvi-muted">{c.description}</p>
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

export default Categories;
