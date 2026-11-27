import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const page = Number(params.get('page') || 1);
  const category = params.get('category') || '';
  const sort = params.get('sort') || 'newest';
  const minPrice = params.get('minPrice') || '';
  const maxPrice = params.get('maxPrice') || '';
  const search = params.get('q') || '';

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams({
          page: String(page),
          limit: '12',
          sort,
        });
        if (category) query.set('category', category);
        if (minPrice) query.set('minPrice', minPrice);
        if (maxPrice) query.set('maxPrice', maxPrice);
        if (search) query.set('search', search);
        const { data } = await api.get(`/products?${query}`);
        setProducts(data.products);
        setPages(data.pages);
        setTotal(data.total);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [page, category, sort, minPrice, maxPrice, search]);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    if (key !== 'page') next.set('page', '1');
    setParams(next);
  };

  return (
    <div className="section-pad py-10">
      <div className="mb-8">
        <h1 className="page-title">Dukaanka</h1>
        <p className="mt-2 text-nvi-muted">{total} alaabood ayaa la heli karaa</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6 rounded-xl bg-white p-5 shadow-soft h-fit">
          <div>
            <h3 className="text-sm font-semibold">Qaybaha Shopping-ka</h3>
            <p className="mt-1 text-xs text-nvi-muted">Dooro qayb si aad u aragto alaabteeda</p>
            <div className="mt-3 space-y-2">
              <button
                type="button"
                onClick={() => update('category', '')}
                className={`block text-left text-sm ${!category ? 'font-semibold text-nvi-blue' : 'text-nvi-muted'}`}
              >
                Dhammaan
              </button>
              {categories.map((c) => (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => update('category', c._id)}
                  className={`block text-left text-sm leading-snug ${
                    category === c._id ? 'font-semibold text-nvi-blue' : 'text-nvi-muted hover:text-nvi-black'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Qiimaha</h3>
            <div className="mt-3 flex gap-2">
              <input
                type="number"
                placeholder="Ugu yar"
                defaultValue={minPrice}
                className="input-field"
                onBlur={(e) => update('minPrice', e.target.value)}
              />
              <input
                type="number"
                placeholder="Ugu badan"
                defaultValue={maxPrice}
                className="input-field"
                onBlur={(e) => update('maxPrice', e.target.value)}
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Kala sooc</h3>
            <select className="input-field mt-3" value={sort} onChange={(e) => update('sort', e.target.value)}>
              <option value="newest">Kuwa cusub</option>
              <option value="price_asc">Qiimo: Hoose → Sare</option>
              <option value="price_desc">Qiimo: Sare → Hoose</option>
              <option value="rating">Ugu qiimaysan</option>
              <option value="name">Magaca</option>
            </select>
          </div>
        </aside>

        <div>
          {loading ? (
            <LoadingSpinner label="Alaabta waa la rarayaa..." />
          ) : products.length === 0 ? (
            <div className="rounded-xl bg-white p-12 text-center shadow-soft">
              <p className="text-nvi-muted">Alaab lama helin.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
              {pages > 1 && (
                <div className="mt-8 flex justify-center gap-2">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => update('page', String(p))}
                      className={`h-9 w-9 rounded-md text-sm font-medium ${
                        page === p ? 'bg-nvi-blue text-white' : 'bg-white text-nvi-black shadow-soft'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
