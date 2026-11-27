import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';

const Wishlist = () => {
  const { wishlist } = useWishlist();
  const products = wishlist.products || [];

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Liiska Rabitaanka</h1>
      {products.length === 0 ? (
        <div className="mt-8 text-center">
          <p className="text-nvi-muted">Liiskaagu waa madhan yahay.</p>
          <Link to="/shop" className="btn-primary mt-4">
            Baadh Alaabta
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
