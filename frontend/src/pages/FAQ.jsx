const faqs = [
  {
    q: 'NVI maxay qaabilaa lacag-bixin ahaan?',
    a: 'Lacag marka la keeno (COD), EVC Plus, ZAAD, Sahal, eDahab, iyo online gateway marka la diyaariyo.',
  },
  {
    q: 'Sidee u shaqeeyaa lacagta mobile-ka?',
    a: 'U dir lacagta lambarka ganacsiga, geli tixraaca checkout-ka, ka dibna maamuluhu wuu xaqiijiyaa.',
  },
  {
    q: 'Sideen u raadraacaa dalabkayga?',
    a: 'Isticmaal bogga “Raadi Dalabka” adigoo gelinaya lambarka NVI, ama ka eeg “Dalabadayda”.',
  },
  {
    q: 'Ma isticmaali karaa coupon / qiimo dhimis?',
    a: 'Haa. Checkout-ka geli koodhka. Tijaabo: NVI10 ama WELCOME20.',
  },
];

const FAQ = () => (
  <div className="section-pad py-10">
    <h1 className="page-title">Su&apos;aalaha Badanka</h1>
    <div className="mt-8 space-y-4">
      {faqs.map((f) => (
        <div key={f.q} className="rounded-xl bg-white p-5 shadow-soft">
          <h2 className="font-semibold">{f.q}</h2>
          <p className="mt-2 text-sm text-nvi-muted">{f.a}</p>
        </div>
      ))}
    </div>
  </div>
);

export default FAQ;
