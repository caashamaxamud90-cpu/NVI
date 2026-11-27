import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import api, { resolveImage } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import VideoClip from '../components/VideoClip';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

const CLIPS = [
  {
    title: 'Suudhka & Fashion',
    src: 'https://videos.pexels.com/video-files/3254011/3254011-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Kabaha Casriga ah',
    src: 'https://videos.pexels.com/video-files/5638207/5638207-uhd_2560_1440_24fps.mp4',
    poster: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Elektarooniga',
    src: 'https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Nolosha Dukaanka',
    src: 'https://videos.pexels.com/video-files/5659612/5659612-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=70',
  },
];

const HERO_VIDEO = 'https://videos.pexels.com/video-files/5659612/5659612-uhd_2560_1440_25fps.mp4';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { items: recent } = useRecentlyViewed();

  useEffect(() => {
    const load = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products?featured=true&limit=8'),
          api.get('/categories'),
        ]);
        setFeatured(prodRes.data.products);
        setCategories(catRes.data.categories);
      } catch {
        setFeatured([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <LoadingSpinner label="Waa la rarayaa..." />;

  return (
    <div>
      <section className="relative min-h-[88vh] overflow-hidden bg-nvi-black text-white">
        <video
          className="animate-kenburns absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          poster="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=80"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-nvi-black via-nvi-black/80 to-nvi-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(27,107,255,0.25),transparent_45%)]" />

        <div className="section-pad relative flex min-h-[88vh] flex-col justify-center py-20">
          <div className="animate-fade-up flex items-center gap-4 sm:gap-5">
            <img
              src="/nvi-logo.jpg"
              alt="NVI"
              className="animate-float h-16 w-16 rounded-2xl object-cover shadow-lift sm:h-20 sm:w-20 md:h-24 md:w-24"
            />
            <p className="font-display text-6xl tracking-tight sm:text-7xl md:text-8xl">NVI</p>
          </div>
          <h1 className="animate-fade-up-delay mt-4 max-w-xl text-2xl font-medium leading-snug text-white/95 sm:text-3xl">
            Dukaanka casriga ah ee noloshaada
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
            Alaab la xushay, lacag-bixin la aamini karo, iyo khibrad fudud laga bilaabo doorashada ilaa gaarsiinta.
          </p>
          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">
              Hadda Iibso <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Eeg Qaybaha
            </Link>
          </div>
          <p className="animate-soft-pulse mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/60">
            <Play className="h-3.5 w-3.5 fill-white/60" /> Video live · muted
          </p>
        </div>
      </section>

      <section className="section-pad py-14">
        <div className="mb-6">
          <h2 className="page-title text-3xl sm:text-4xl">Videos Yar oo Animated</h2>
          <p className="mt-2 text-nvi-muted">Daawo qaybaha dukaanka si nool — fashion, kabo, iyo elektarooniga.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIPS.map((clip, i) => (
            <VideoClip
              key={clip.title}
              src={clip.src}
              poster={clip.poster}
              title={clip.title}
              className={`aspect-[3/4] animate-fade-up`}
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </section>

      <section className="section-pad py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="page-title text-3xl sm:text-4xl">Qaybaha Dukaanka</h2>
            <p className="mt-2 text-nvi-muted">
              Suudhka Ragga · Dharka Dumarka · Dharka Ragga · Kabaha · Ciyaalka · Elektarooniga
            </p>
          </div>
          <Link to="/categories" className="hidden text-sm font-semibold text-nvi-blue sm:inline">
            Dhammaan qaybaha →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Link
              key={cat._id}
              to={`/shop?category=${cat._id}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <img
                src={resolveImage(cat.image)}
                alt={cat.name}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nvi-black/85 via-nvi-black/25 to-transparent transition group-hover:from-nvi-black/70" />
              <div className="absolute bottom-4 left-4 right-4 translate-y-0 transition duration-300 group-hover:-translate-y-1">
                <h3 className="font-display text-xl leading-tight text-white sm:text-2xl">{cat.name}</h3>
                <p className="mt-1 text-xs text-white/70">{cat.productCount || 0} alaabood</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="section-pad">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="page-title text-3xl sm:text-4xl">Alaabta Caanka ah</h2>
              <p className="mt-2 text-nvi-muted">Alaabta ugu wanaagsan ee NVI ay kuu soo xushay.</p>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-nvi-blue">
              Dhammaan eeg
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad py-16">
        <div className="relative overflow-hidden rounded-2xl bg-nvi-charcoal px-6 py-12 text-white sm:px-12">
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-35"
            src="https://videos.pexels.com/video-files/4386431/4386431-uhd_2560_1440_25fps.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nvi-charcoal via-nvi-charcoal/85 to-nvi-charcoal/50" />
          <div className="relative max-w-xl">
            <p className="font-display text-4xl sm:text-5xl">Si aad u rabto u bixi</p>
            <p className="mt-3 text-sm text-white/70 sm:text-base">
              Lacag marka la keeno, EVC Plus, ZAAD, Sahal, iyo eDahab — lacag-bixinta Soomaaliya loogu talagalay.
            </p>
            <Link to="/shop" className="btn-primary mt-6">
              Bilow Iibsiga
            </Link>
          </div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="bg-white py-16">
          <div className="section-pad">
            <h2 className="page-title text-3xl sm:text-4xl">Dhawaan aad eegtay</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recent.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
