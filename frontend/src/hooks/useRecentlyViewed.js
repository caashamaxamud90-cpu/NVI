import { useCallback, useEffect, useState } from 'react';

const KEY = 'nvi_recently_viewed';

export const useRecentlyViewed = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem(KEY) || '[]'));
    } catch {
      setItems([]);
    }
  }, []);

  const addViewed = useCallback((product) => {
    if (!product?._id) return;
    setItems((prev) => {
      const filtered = prev.filter((p) => p._id !== product._id);
      const next = [
        {
          _id: product._id,
          name: product.name,
          price: product.price,
          images: product.images,
          slug: product.slug,
          rating: product.rating,
        },
        ...filtered,
      ].slice(0, 8);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { items, addViewed };
};
