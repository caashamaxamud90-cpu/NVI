import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const empty = {
  name: '',
  description: '',
  shortDescription: '',
  price: '',
  compareAtPrice: '',
  stock: '',
  category: '',
  brand: '',
  sku: '',
  tags: '',
  featured: false,
};

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/categories/admin/all').then((res) => setCategories(res.data.categories));
    if (isEdit) {
      api
        .get(`/products/${id}`)
        .then((res) => {
          const p = res.data.product;
          setForm({
            name: p.name,
            description: p.description,
            shortDescription: p.shortDescription || '',
            price: p.price,
            compareAtPrice: p.compareAtPrice || '',
            stock: p.stock,
            category: p.category?._id || p.category,
            brand: p.brand || '',
            sku: p.sku || '',
            tags: (p.tags || []).join(', '),
            featured: p.featured,
          });
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append('images', f));
      if (isEdit) await api.put(`/products/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      else await api.post('/products', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(isEdit ? 'Product updated' : 'Product created');
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-semibold">{isEdit ? 'Edit Product' : 'Add Product'}</h1>
      <form onSubmit={onSubmit} className="mt-6 max-w-3xl space-y-3 rounded-xl bg-white p-6 shadow-soft">
        {Object.keys(empty)
          .filter((k) => k !== 'featured')
          .map((field) =>
            field === 'category' ? (
              <select
                key={field}
                required
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            ) : field === 'description' ? (
              <textarea
                key={field}
                required
                className="input-field min-h-[120px]"
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            ) : (
              <input
                key={field}
                required={['name', 'price', 'stock'].includes(field)}
                type={['price', 'compareAtPrice', 'stock'].includes(field) ? 'number' : 'text'}
                className="input-field"
                placeholder={field}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              />
            )
          )}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          />
          Featured product
        </label>
        <input type="file" multiple accept="image/*" onChange={(e) => setFiles([...e.target.files])} />
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : 'Save Product'}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
