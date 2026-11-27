import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const onSearch = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${isActive ? 'text-nvi-blue' : 'text-nvi-charcoal hover:text-nvi-blue'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-nvi-slate/10 bg-white/90 backdrop-blur-md">
      <div className="section-pad flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img src="/nvi-logo.jpg" alt="NVI" className="h-10 w-10 rounded-lg object-cover shadow-sm sm:h-11 sm:w-11" />
          <span className="font-display text-3xl tracking-tight text-nvi-black">NVI</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" className={linkClass} end>
            Bogga Hore
          </NavLink>
          <NavLink to="/shop" className={linkClass}>
            Dukaanka
          </NavLink>
          <NavLink to="/categories" className={linkClass}>
            Qaybaha
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            Nagu Saabsan
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Nala Soo Xiriir
          </NavLink>
        </nav>

        <form onSubmit={onSearch} className="hidden max-w-xs flex-1 items-center md:flex lg:max-w-sm">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-nvi-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Raadi alaabta..."
              className="w-full rounded-md border border-nvi-slate/15 bg-nvi-snow py-2 pl-9 pr-3 text-sm outline-none focus:border-nvi-blue"
            />
          </div>
        </form>

        <div className="flex items-center gap-2 sm:gap-3">
          {isAdmin ? (
            <Link to="/admin" className="btn-primary hidden px-3 py-2 text-xs sm:inline-flex">
              Maamulka
            </Link>
          ) : null}

          <Link to="/wishlist" className="relative rounded-md p-2 text-nvi-charcoal hover:bg-nvi-mist" title="Liiska rabitaanka">
            <Heart className="h-5 w-5" />
            {wishlist.products?.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-nvi-blue text-[10px] text-white">
                {wishlist.products.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative rounded-md p-2 text-nvi-charcoal hover:bg-nvi-mist" title="Gaadhiga">
            <ShoppingBag className="h-5 w-5" />
            {cart.totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-nvi-blue text-[10px] text-white">
                {cart.totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="relative group">
              <Link to="/profile" className="flex items-center gap-1 rounded-md p-2 text-nvi-charcoal hover:bg-nvi-mist">
                <User className="h-5 w-5" />
                <span className="hidden text-sm font-medium sm:inline">{user?.name?.split(' ')[0]}</span>
              </Link>
              <div className="invisible absolute right-0 top-full z-20 mt-1 w-44 rounded-md border border-nvi-slate/10 bg-white py-2 opacity-0 shadow-soft transition group-hover:visible group-hover:opacity-100">
                <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-nvi-mist">
                  Akoonkayga
                </Link>
                <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-nvi-mist">
                  Dalabadayda
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-nvi-mist"
                >
                  Ka bax
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn-primary px-3 py-2 text-xs sm:text-sm">
              Gal
            </Link>
          )}

          <button
            type="button"
            className="rounded-md p-2 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Fur liiska"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-nvi-slate/10 bg-white px-4 py-4 lg:hidden">
          <form onSubmit={onSearch} className="mb-4 md:hidden">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Raadi alaabta..."
              className="input-field"
            />
          </form>
          <div className="flex flex-col gap-3">
            <NavLink to="/" onClick={() => setOpen(false)} className={linkClass} end>
              Bogga Hore
            </NavLink>
            <NavLink to="/shop" onClick={() => setOpen(false)} className={linkClass}>
              Dukaanka
            </NavLink>
            <NavLink to="/categories" onClick={() => setOpen(false)} className={linkClass}>
              Qaybaha
            </NavLink>
            <NavLink to="/about" onClick={() => setOpen(false)} className={linkClass}>
              Nagu Saabsan
            </NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass}>
              Nala Soo Xiriir
            </NavLink>
            {isAdmin && (
              <Link to="/admin" onClick={() => setOpen(false)} className="text-sm font-medium text-nvi-blue">
                Maamulka
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
