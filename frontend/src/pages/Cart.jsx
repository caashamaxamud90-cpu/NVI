import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { resolveImage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { cart, loading, updateQuantity, removeItem } = useCart();

  if (loading) return <LoadingSpinner label="Gaadhiga waa la rarayaa..." />;

  if (!cart.items?.length) {
    return (
      <div className="section-pad py-20 text-center">
        <h1 className="page-title">Gaadhigaaga</h1>
        <p className="mt-3 text-nvi-muted">Gaadhigaagu waa madhan yahay.</p>
        <Link to="/shop" className="btn-primary mt-6">
          Sii wad iibsiga
        </Link>
      </div>
    );
  }

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Gaadhigaaga</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {cart.items.map((item) => (
            <div key={item._id} className="flex gap-4 rounded-xl bg-white p-4 shadow-soft">
              <img
                src={resolveImage(item.product?.images?.[0])}
                alt={item.product?.name}
                className="h-24 w-24 rounded-md object-cover"
              />
              <div className="flex flex-1 flex-col">
                <Link to={`/product/${item.product?._id}`} className="font-medium hover:text-nvi-blue">
                  {item.product?.name}
                </Link>
                <p className="mt-1 text-sm text-nvi-muted">${Number(item.price).toFixed(2)}</p>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center rounded-md border border-nvi-slate/15">
                    <button type="button" className="p-2" onClick={() => updateQuantity(item._id, item.quantity - 1)}>
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button type="button" className="p-2" onClick={() => updateQuantity(item._id, item.quantity + 1)}>
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    <button type="button" onClick={() => removeItem(item._id)} className="text-red-500" title="Tirtir">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-soft">
          <h2 className="text-lg font-semibold">Warbixinta Dalabka</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-nvi-muted">Wadarta hoose</span>
              <span>${Number(cart.subtotal || 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-nvi-muted">Alaabta</span>
              <span>{cart.totalItems}</span>
            </div>
          </div>
          <Link to="/checkout" className="btn-primary mt-6 w-full">
            Sii wad Bixinta
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
