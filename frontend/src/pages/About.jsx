const About = () => (
  <div>
    <section className="relative overflow-hidden bg-nvi-black py-24 text-white">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="section-pad relative">
        <p className="font-display text-6xl sm:text-7xl">NVI</p>
        <p className="mt-4 max-w-xl text-lg text-white/80">
          Waxaan dhisaynaa khibrad iibsi casri ah oo loogu talagalay macaamiisha Soomaaliyeed iyo ka baxsan.
        </p>
      </div>
    </section>
    <div className="section-pad grid gap-10 py-16 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-4xl">Sheekadeena</h2>
        <p className="mt-4 leading-relaxed text-nvi-muted">
          NVI waxaa loo aasaasay si loo keeno dukaanka online-ka ah oo tayo sare leh. Waxaan si taxadar leh
          u xushnaa alaabta: suudhka, dharka, kabaha, ciyaalka, elektarooniga iyo quruxda — ka dibna
          waxaan kuu keenaa lacag-bixin fudud iyo raadraac cad.
        </p>
      </div>
      <div>
        <h2 className="font-display text-4xl">Waxaan ku dhisannahay</h2>
        <ul className="mt-4 space-y-3 text-nvi-muted">
          <li>Alaab la xushay iyo qiimo daacad ah</li>
          <li>Akoono ammaan ah iyo maamul la ilaaliyo</li>
          <li>Lacag-bixinta mobile-ka oo la xaqiijiyo</li>
          <li>Website ka shaqeeya mobile, tablet iyo desktop</li>
        </ul>
      </div>
    </div>
  </div>
);

export default About;
