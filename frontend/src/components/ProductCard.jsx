import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { resolveImage } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product._id);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/product/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-nvi-mist">
        <img
          src={resolveImage(product.images?.[0])}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.compareAtPrice > product.price && (
          <span className="absolute left-3 top-3 bg-nvi-blue px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
            Qiimo dhimis
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={() => toggleWishlist(product._id)}
        className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow-sm transition hover:scale-105"
        aria-label="Ku dar liiska rabitaanka"
      >
        <Heart className={`h-4 w-4 ${liked ? 'fill-nvi-blue text-nvi-blue' : 'text-nvi-charcoal'}`} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs uppercase tracking-wider text-nvi-muted">{product.category?.name || product.brand}</p>
        <Link to={`/product/${product._id}`} className="mt-1 line-clamp-2 font-medium text-nvi-black hover:text-nvi-blue">
          {product.name}
        </Link>
        <div className="mt-2 flex items-center gap-1 text-xs text-nvi-muted">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{product.rating?.toFixed?.(1) || product.rating || 0}</span>
          <span>({product.numReviews || 0})</span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-lg font-semibold text-nvi-black">${Number(product.price).toFixed(2)}</p>
            {product.compareAtPrice > product.price && (
              <p className="text-xs text-nvi-muted line-through">${Number(product.compareAtPrice).toFixed(2)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product._id, 1)}
            className="rounded-md bg-nvi-black p-2.5 text-white transition hover:bg-nvi-blue"
            aria-label="Ku dar gaadhiga"
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
