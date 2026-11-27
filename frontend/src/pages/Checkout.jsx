import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';

const fieldLabels = {
  fullName: 'Magaca oo buuxa',
  phone: 'Taleefanka',
  street: 'Waddada / Cinwaanka',
  city: 'Magaalada',
  state: 'Gobolka',
  country: 'Dalka',
  zipCode: 'Koodhka boostada',
};

const methodNames = {
  cod: 'Lacag marka la keeno',
  evc_plus: 'EVC Plus',
  zaad: 'ZAAD',
  sahal: 'Sahal',
  edahab: 'eDahab',
  online: 'Lacag online',
};

const Checkout = () => {
  const { user } = useAuth();
  const { cart, fetchCart } = useCart();
  const navigate = useNavigate();
  const [methods, setMethods] = useState([]);
  const [instructions, setInstructions] = useState({});
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [form, setForm] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    country: user?.address?.country || 'Soomaaliya',
    zipCode: user?.address?.zipCode || '',
    paymentMethod: 'cod',
    paymentReference: '',
    senderNumber: '',
    notes: '',
  });

  useEffect(() => {
    api.get('/payments/methods').then((res) => {
      setMethods(res.data.methods);
      setInstructions(res.data.instructions);
    });
  }, []);

  if (!cart.items?.length) {
    return (
      <div className="section-pad py-20 text-center">
        <p>Gaadhigaagu waa madhan yahay.</p>
        <Link to="/shop" className="btn-primary mt-4">
          Hadda Iibso
        </Link>
      </div>
    );
  }

  const subtotal = Number(cart.subtotal || 0);
  const shipping = subtotal >= 100 ? 0 : 5;
  const total = Math.max(0, subtotal + shipping - discount);
  const activeInstructions = instructions[form.paymentMethod];

  const applyCoupon = async () => {
    try {
      const { data } = await api.post('/coupons/validate', { code: couponCode, subtotal });
      setDiscount(data.coupon.discount);
      toast.success(`Qiimo dhimis: -$${data.coupon.discount.toFixed(2)}`);
    } catch (err) {
      setDiscount(0);
      toast.error(err.message);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          street: form.street,
          city: form.city,
          state: form.state,
          country: form.country,
          zipCode: form.zipCode,
        },
        paymentMethod: form.paymentMethod,
        couponCode: discount > 0 ? couponCode : '',
        paymentReference: form.paymentReference,
        senderNumber: form.senderNumber,
        notes: form.notes,
      });
      await fetchCart();
      toast.success('Dalabka si guul leh ayaa loo diray');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-pad py-10">
      <h1 className="page-title">Bixinta / Checkout</h1>
      <form onSubmit={onSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold">Cinwaanka Gaarsiinta</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {['fullName', 'phone', 'street', 'city', 'state', 'country', 'zipCode'].map((field) => (
                <input
                  key={field}
                  required={['fullName', 'phone', 'street', 'city'].includes(field)}
                  className={`input-field ${field === 'street' ? 'sm:col-span-2' : ''}`}
                  placeholder={fieldLabels[field]}
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                />
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-soft">
            <h2 className="text-lg font-semibold">Habka Lacag-bixinta</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {methods.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-3 text-sm ${
                    form.paymentMethod === m.id ? 'border-nvi-blue bg-nvi-blue-soft/40' : 'border-nvi-slate/15'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.paymentMethod === m.id}
                    onChange={() => setForm({ ...form, paymentMethod: m.id })}
                  />
                  {methodNames[m.id] || m.name}
                </label>
              ))}
            </div>

            {activeInstructions && (
              <div className="mt-4 rounded-md bg-nvi-mist p-4 text-sm text-nvi-muted">
                {activeInstructions.number && (
                  <p className="font-medium text-nvi-black">
                    U dir: {activeInstructions.number} ({activeInstructions.accountName})
                  </p>
                )}
                {activeInstructions.steps && (
                  <ol className="mt-2 list-decimal space-y-1 pl-4">
                    {activeInstructions.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                )}
                {activeInstructions.note && <p>{activeInstructions.note}</p>}
                {['evc_plus', 'zaad', 'sahal', 'edahab'].includes(form.paymentMethod) && (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <input
                      className="input-field"
                      placeholder="Lambarka aad ka dirtay"
                      value={form.senderNumber}
                      onChange={(e) => setForm({ ...form, senderNumber: e.target.value })}
                    />
                    <input
                      className="input-field"
                      placeholder="Tixraaca lacag-dirista"
                      value={form.paymentReference}
                      onChange={(e) => setForm({ ...form, paymentReference: e.target.value })}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-soft">
          <h2 className="text-lg font-semibold">Warbixinta</h2>
          <div className="mt-4 space-y-2 text-sm">
            {cart.items.map((item) => (
              <div key={item._id} className="flex justify-between gap-2">
                <span className="text-nvi-muted">
                  {item.product?.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-nvi-slate/10 pt-2">
              <span>Wadarta hoose</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Gaarsiinta</span>
              <span>{shipping === 0 ? 'Bilaash' : `$${shipping.toFixed(2)}`}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>Qiimo dhimis</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-semibold">
              <span>Wadarta</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <input
              className="input-field"
              placeholder="Koodhka qiimo-dhimista"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />
            <button type="button" onClick={applyCoupon} className="btn-secondary shrink-0">
              Isticmaal
            </button>
          </div>

          <textarea
            className="input-field mt-3 min-h-[70px]"
            placeholder="Faallooyinka dalabka (ikhtiyaari)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />

          <button type="submit" disabled={loading} className="btn-primary mt-4 w-full">
            {loading ? 'Dalabka waa la dirayaa...' : 'Dir Dalabka'}
          </button>
        </aside>
      </form>
      {loading && <LoadingSpinner label="Dalabka waa la fulinayaa..." />}
    </div>
  );
};

export default Checkout;
