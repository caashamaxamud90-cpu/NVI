import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  PlusCircle,
  Settings,
  ShoppingBag,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Alaabta', icon: Package },
  { to: '/admin/products/new', label: 'Ku dar Alaab', icon: PlusCircle },
  { to: '/admin/categories', label: 'Qaybaha', icon: FolderTree },
  { to: '/admin/orders', label: 'Dalabada', icon: ShoppingBag },
  { to: '/admin/customers', label: 'Macaamiisha', icon: Users },
  { to: '/admin/payments', label: 'Lacag-bixinta', icon: CreditCard },
  { to: '/admin/reviews', label: 'Dib-u-eegista', icon: MessageSquare },
  { to: '/admin/coupons', label: 'Qiimo-dhimista', icon: Tag },
  { to: '/admin/reports', label: 'Warbixinada', icon: BarChart3 },
  { to: '/admin/settings', label: 'Dejinta', icon: Settings },
];

const AdminLayout = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  const nav = (
    <nav className="flex flex-col gap-1 p-4">
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
              isActive ? 'bg-nvi-blue text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`
          }
        >
          <Icon className="h-4 w-4" />
          {label}
        </NavLink>
      ))}
      <button
        type="button"
        onClick={onLogout}
        className="mt-4 flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-white/5"
      >
        <LogOut className="h-4 w-4" />
        Ka bax
      </button>
    </nav>
  );

  return (
    <div className="min-h-screen bg-nvi-mist lg:flex">
      <aside className="hidden w-64 shrink-0 bg-nvi-black lg:block">
        <div className="border-b border-white/10 px-5 py-5">
          <Link to="/" className="flex items-center gap-2">
            <img src="/nvi-logo.jpg" alt="NVI" className="h-9 w-9 rounded-lg object-cover" />
            <span className="font-display text-3xl text-white">NVI</span>
          </Link>
          <p className="mt-1 text-xs text-white/50">Maamulka Dukaanka</p>
        </div>
        {nav}
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-nvi-slate/10 bg-white px-4 py-3 lg:px-8">
          <div className="flex items-center gap-3">
            <button type="button" className="rounded-md p-2 lg:hidden" onClick={() => setOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-semibold text-nvi-black">Soo dhawoow, {user?.name}</p>
              <p className="text-xs text-nvi-muted">Maamul dukaanka NVI</p>
            </div>
          </div>
          <Link to="/" className="btn-secondary py-2 text-xs">
            Eeg Dukaanka
          </Link>
        </header>

        <div className="flex-1 p-4 lg:p-8">
          <Outlet />
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-nvi-black">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <span className="font-display text-2xl text-white">NVI</span>
              <button type="button" onClick={() => setOpen(false)}>
                <X className="h-5 w-5 text-white" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
