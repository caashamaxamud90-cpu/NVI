import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="mt-auto border-t border-nvi-slate/10 bg-nvi-black text-white">
    <div className="section-pad grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <div className="flex items-center gap-3">
          <img src="/nvi-logo.jpg" alt="NVI" className="h-12 w-12 rounded-xl object-cover" />
          <p className="font-display text-4xl">NVI</p>
        </div>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
          Dukaanka casriga ah ee Soomaaliya — alaab tayo leh iyo lacag-bixin degdeg ah (EVC, ZAAD, Sahal, eDahab).
        </p>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Dukaanka</h4>
        <div className="mt-4 flex flex-col gap-2 text-sm text-white/65">
          <Link to="/shop" className="hover:text-white">
            Dhammaan Alaabta
          </Link>
          <Link to="/categories" className="hover:text-white">
            Qaybaha
          </Link>
          <Link to="/track-order" className="hover:text-white">
            Raadi Dalabka
          </Link>
          <Link to="/faq" className="hover:text-white">
            Su&apos;aalaha Badanka
          </Link>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Shirkadda</h4>
        <div className="mt-4 flex flex-col gap-2 text-sm text-white/65">
          <Link to="/about" className="hover:text-white">
            Nagu Saabsan
          </Link>
          <Link to="/contact" className="hover:text-white">
            Nala Soo Xiriir
          </Link>
          <Link to="/privacy" className="hover:text-white">
            Qaanuunka Sirta
          </Link>
          <Link to="/terms" className="hover:text-white">
            Shuruudaha
          </Link>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Taageero</h4>
        <div className="mt-4 space-y-2 text-sm text-white/65">
          <p>support@nvi.shop</p>
          <p>+252 61 000 0000</p>
          <p>Muqdisho, Soomaaliya</p>
        </div>
      </div>
    </div>
    <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
      © {new Date().getFullYear()} NVI. Xuquuqda oo dhan way xifdisan tahay.
    </div>
  </footer>
);

export default Footer;
