import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const SearchResults = () => {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    api
      .get(`/products?search=${encodeURIComponent(q)}&limit=24`)
      .then((res) => setProducts(res.data.products))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Natiijada Raadinta</h1>
      <p className="mt-2 text-nvi-muted">
        {q ? `Natiijooyinka “${q}”` : 'Geli erey aad raadinayso'}
      </p>
      {loading ? (
        <LoadingSpinner label="Waa la raadinayaa..." />
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
          {products.length === 0 && <p className="text-nvi-muted">Wax natiijo ah lama helin.</p>}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
