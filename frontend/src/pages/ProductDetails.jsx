import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { resolveImage } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { addViewed } = useRecentlyViewed();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [pRes, rRes, revRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/related`),
          api.get(`/reviews/product/${id}`),
        ]);
        setProduct(pRes.data.product);
        setRelated(rRes.data.products);
        setReviews(revRes.data.reviews);
        addViewed(pRes.data.product);
        setActiveImg(0);
        setQty(1);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, addViewed]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.error('Fadlan geli si aad u qorto dib-u-eegis');
    try {
      await api.post('/reviews', { ...reviewForm, productId: id });
      toast.success('Dib-u-eegista waa la diray');
      const { data } = await api.get(`/reviews/product/${id}`);
      setReviews(data.reviews);
      setReviewForm({ rating: 5, title: '', comment: '' });
      const p = await api.get(`/products/${id}`);
      setProduct(p.data.product);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!product) {
    return (
      <div className="section-pad py-20 text-center">
        <p>Alaabta lama helin.</p>
        <Link to="/shop" className="btn-primary mt-4">
          Ku noqo Dukaanka
        </Link>
      </div>
    );
  }

  return (
    <div className="section-pad py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-2xl bg-white shadow-soft">
            <img
              src={resolveImage(product.images?.[activeImg])}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`h-16 w-16 overflow-hidden rounded-md border-2 ${
                    activeImg === i ? 'border-nvi-blue' : 'border-transparent'
                  }`}
                >
                  <img src={resolveImage(img)} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="animate-fade-up">
          <p className="text-sm uppercase tracking-wider text-nvi-muted">{product.category?.name}</p>
          <h1 className="mt-2 font-display text-4xl text-nvi-black sm:text-5xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>{product.rating} ({product.numReviews} dib-u-eegis)</span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-3xl font-semibold">${Number(product.price).toFixed(2)}</p>
            {product.compareAtPrice > product.price && (
              <p className="text-nvi-muted line-through">${Number(product.compareAtPrice).toFixed(2)}</p>
            )}
          </div>
          <p className="mt-4 leading-relaxed text-nvi-muted">{product.description}</p>
          <p className={`mt-4 text-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} ayaa kaydka ku jira` : 'Kaydka wuu dhammaaday'}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-md border border-nvi-slate/15 bg-white">
              <button type="button" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button
                type="button"
                className="p-3"
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              disabled={product.stock < 1}
              onClick={() => addToCart(product._id, qty)}
              className="btn-primary"
            >
              Ku dar Gaadhiga
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product._id)}
              className="btn-secondary"
            >
              <Heart className={`h-4 w-4 ${isInWishlist(product._id) ? 'fill-nvi-blue text-nvi-blue' : ''}`} />
              Liiska Rabitaanka
            </button>
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold">Dib-u-eegista Macaamiisha</h2>
          <div className="mt-4 space-y-4">
            {reviews.length === 0 && <p className="text-sm text-nvi-muted">Weli dib-u-eegis ma jirto.</p>}
            {reviews.map((r) => (
              <div key={r._id} className="border-b border-nvi-slate/10 pb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{r.rating}</span>
                  <span className="text-nvi-muted">by {r.user?.name}</span>
                </div>
                {r.title && <p className="mt-1 font-medium">{r.title}</p>}
                <p className="mt-1 text-sm text-nvi-muted">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submitReview} className="rounded-xl bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold">Qor Dib-u-eegis</h2>
          <div className="mt-4 space-y-3">
            <select
              className="input-field"
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Xiddigood
                </option>
              ))}
            </select>
            <input
              className="input-field"
              placeholder="Cinwaan (ikhtiyaari)"
              value={reviewForm.title}
              onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
            />
            <textarea
              className="input-field min-h-[100px]"
              placeholder="Dib-u-eegistaada"
              required
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
            />
            <button type="submit" className="btn-primary">
              Dir Dib-u-eegista
            </button>
          </div>
        </form>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="page-title text-3xl">Alaabta la xidhiidha</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
