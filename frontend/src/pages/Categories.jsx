import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Baby,
  Briefcase,
  Footprints,
  Laptop,
  Shirt,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import api, { resolveImage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const DEPARTMENTS = [
  {
    title: '1. Suudhka Ragga',
    tip: 'Halkan waa suudhka ragga: suit madow, navy, blazer iyo set formal.',
    match: (name) => /suudh/i.test(name),
    icon: Briefcase,
  },
  {
    title: '2. Dharka Dumarka',
    tip: 'Halkan waa dharka dumarka: Dirac, baatiyo, hijab iyo fashion.',
    match: (name) => /dharka dumarka/i.test(name),
    icon: Users,
  },
  {
    title: '3. Dharka Ragga',
    tip: 'Halkan waa dharka ragga: shaati, surwaal, jaacket.',
    match: (name) => /dharka ragga/i.test(name),
    icon: Shirt,
  },
  {
    title: '4. Kabaha Dumarka',
    tip: 'Halkan waa kabaha dumarka: heels, flats iyo sneakers.',
    match: (name) => /kabaha dumarka/i.test(name),
    icon: Footprints,
  },
  {
    title: '5. Kabaha Ragga',
    tip: 'Halkan waa kabaha ragga: formal, sneakers iyo boots.',
    match: (name) => /kabaha ragga/i.test(name),
    icon: Footprints,
  },
  {
    title: '6. Ciyaalka',
    tip: 'Halkan waa alaabta ciyaalka: dhar, kabo iyo backpack.',
    match: (name) => /ciyaalka/i.test(name),
    icon: Baby,
  },
  {
    title: '7. Elektarooniga',
    tip: 'Halkan waa elektarooniga: telefoon, laptop, headphones, smartwatch.',
    match: (name) => /elektarooniga|electronics/i.test(name),
    icon: Laptop,
  },
  {
    title: '8. Quruxda & Daryeelka',
    tip: 'Halkan waa quruxda: skincare iyo cadarka.',
    match: (name) => /quruxda|beauty/i.test(name),
    icon: Sparkles,
  },
];

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/categories')
      .then((res) => setCategories(res.data.categories))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Qaybaha waa la rarayaa..." />;

  const used = new Set();
  const sections = DEPARTMENTS.map((dept) => {
    const items = categories.filter((c) => {
      const ok = dept.match(c.name) && !used.has(c._id);
      if (ok) used.add(c._id);
      return ok;
    });
    return { ...dept, items };
  }).filter((s) => s.items.length > 0);

  const leftover = categories.filter((c) => !used.has(c._id));

  return (
    <div className="section-pad py-10">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-nvi-blue">Cashirka Shopping-ka</p>
        <h1 className="page-title mt-2">Qaybaha Dukaanka NVI</h1>
        <p className="mt-3 text-nvi-muted leading-relaxed">
          Website-kan waxaa loo qaybiyay qaybo cad sida dukaanka dhabta ah. Dooro qaybta aad rabto,
          ka dibna arag alaabta ku jirta.
        </p>
      </div>

      <div className="mt-10 space-y-10">
        {sections.map((section) => {
          const Icon = section.icon || User;
          return (
            <section key={section.title} className="rounded-2xl bg-white p-5 shadow-soft sm:p-7">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-nvi-blue-soft p-2.5 text-nvi-blue">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-nvi-black sm:text-2xl">{section.title}</h2>
                  <p className="mt-1 text-sm text-nvi-muted">{section.tip}</p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((cat) => (
                  <Link
                    key={cat._id}
                    to={`/shop?category=${cat._id}`}
                    className="group overflow-hidden rounded-xl border border-nvi-slate/10 bg-nvi-snow transition hover:-translate-y-0.5 hover:border-nvi-blue/30 hover:shadow-lift"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={resolveImage(cat.image)}
                        alt={cat.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-nvi-black">{cat.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-nvi-muted">{cat.description}</p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-nvi-blue">
                        {cat.productCount} alaabood · Geli qaybtan →
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {leftover.length > 0 && (
          <section className="rounded-2xl bg-white p-5 shadow-soft sm:p-7">
            <h2 className="text-xl font-semibold">Qaybo kale</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {leftover.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/shop?category=${cat._id}`}
                  className="overflow-hidden rounded-xl border border-nvi-slate/10 bg-nvi-snow"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={resolveImage(cat.image)} alt={cat.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium">{cat.name}</h3>
                    <p className="mt-1 text-sm text-nvi-muted">{cat.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Categories;
