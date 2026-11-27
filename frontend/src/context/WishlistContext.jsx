import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [wishlist, setWishlist] = useState({ products: [] });

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated || user?.role === 'admin') {
      setWishlist({ products: [] });
      return;
    }
    try {
      const { data } = await api.get('/wishlist');
      setWishlist(data.wishlist);
    } catch {
      setWishlist({ products: [] });
    }
  }, [isAuthenticated, user?.role]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleWishlist = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Fadlan geli si aad u isticmaasho liiska rabitaanka');
      return;
    }
    const exists = wishlist.products?.some((p) => (p._id || p) === productId);
    try {
      if (exists) {
        const { data } = await api.delete(`/wishlist/${productId}`);
        setWishlist(data.wishlist);
        toast.success('Waa laga saaray liiska rabitaanka');
      } else {
        const { data } = await api.post('/wishlist', { productId });
        setWishlist(data.wishlist);
        toast.success('Waa lagu daray liiska rabitaanka');
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const isInWishlist = (productId) =>
    wishlist.products?.some((p) => (p._id || p) === productId);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist, fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
