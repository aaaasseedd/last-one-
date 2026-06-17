import { useState } from 'react';
import { Award, Building2, Calendar, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Filter, Gauge, House, MapPin, Menu, Newspaper, PhoneCall, Search, ShieldCheck, ShoppingBag, Snowflake, Sparkles, Star, Wind, Wrench, X, Zap } from 'lucide-react';

const VIDEO_URL =
  'https://res.cloudinary.com/dfamlzfp7/video/upload/v1781647448/Scene_Builder_-_Create_a_premium_cinematic_video_inside_a_luxurious_traditional_Moroccan_living_pqofo6.mp4';

const PRESENTATION_VIDEO_URL =
  'https://res.cloudinary.com/dfamlzfp7/video/upload/v1781663593/6f4320f1-4d95-426a-8f75-0177cbb17157_nshqt4.mp4';

const navLinks = [
  { label: 'Accueil', href: 'index.html#accueil' },
  {
    label: 'Climatisation',
    children: [
      { label: 'Produits', href: 'products.html' },
      { label: 'Installation', href: 'index.html#installation' }
    ]
  },
  { label: 'Nos Marques', href: 'index.html#nos-marques' },
  { label: 'Blog', href: 'index.html#blog' },
  { label: 'À propos', href: 'index.html#a-propos' },
  { label: 'Contact', href: 'index.html#contact' }
];

const expertiseItems = [
  {
    title: 'Service & Repair',
    image: '/img/expertise-1.png',
    text: 'Notre équipe assure un service fiable, rapide et professionnel pour l’entretien et la réparation de vos systèmes de climatisation.'
  },
  {
    title: 'Nos Locaux',
    image: '/img/expertise-3.png',
    text: 'Découvrez notre espace Global Energie Events et notre sélection de solutions : climatisation, pièces de froid, matériel électrique et location.'
  },
  {
    title: 'Installation',
    image: '/img/expertise-2.png',
    text: 'Nous réalisons l’installation de vos équipements avec soin, efficacité et une qualité de finition adaptée à vos besoins.'
  }
];

const showcaseItems = [
  {
    title: 'Climatiseur Armoire',
    subtitle: 'Solution verticale puissante pour grands espaces.',
    image: '/img/product-1.png'
  },
  {
    title: 'Gainable Carrier',
    subtitle: 'Système discret pour une climatisation homogène.',
    image: '/img/product-2.png'
  },
  {
    title: 'Cassette Plafonnier',
    subtitle: 'Diffusion d’air élégante pour bureaux et commerces.',
    image: '/img/product-3.png'
  },
  {
    title: 'Split Mural Midea',
    subtitle: 'Design moderne, confort rapide et faible consommation.',
    image: '/img/product-4.png'
  }
];

const productCategories = ['Tous', 'Split mural', 'Gainable', 'Cassette', 'Armoire'];

const productItems = [
  {
    title: 'Split Mural Inverter Premium',
    brand: 'Midea / Carrier',
    category: 'Split mural',
    power: '9 000 - 24 000 BTU',
    energy: 'A++ Inverter',
    use: 'Maison, chambre, bureau',
    image: '/img/product-4.png',
    description: 'Climatiseur mural moderne, silencieux et économique avec mode chaud/froid pour un confort rapide au quotidien.',
    tags: ['Silencieux', 'Chaud/Froid', 'Économie énergie'],
    badge: 'Le plus demandé'
  },
  {
    title: 'Split Mural Compact Design',
    brand: 'Solution résidentielle',
    category: 'Split mural',
    power: '12 000 - 18 000 BTU',
    energy: 'Faible consommation',
    use: 'Appartement, salon, petit commerce',
    image: '/img/product-4.png',
    description: 'Une solution compacte avec finition propre, télécommande intuitive et intégration élégante dans les espaces modernes.',
    tags: ['Compact', 'Télécommande', 'Design moderne'],
    badge: 'Confort maison'
  },
  {
    title: 'Gainable Carrier Pro',
    brand: 'Carrier',
    category: 'Gainable',
    power: '24 000 - 60 000 BTU',
    energy: 'Installation cachée',
    use: 'Villa, bureau, showroom',
    image: '/img/product-2.png',
    description: 'Système discret installé dans le faux plafond pour une diffusion homogène, premium et presque invisible.',
    tags: ['Discret', 'Grand espace', 'Finition premium'],
    badge: 'Premium'
  },
  {
    title: 'Gainable Multi-Zones',
    brand: 'Professionnel',
    category: 'Gainable',
    power: '36 000 BTU+',
    energy: 'Débit d’air optimisé',
    use: 'Plateaux de bureaux, villas',
    image: '/img/product-2.png',
    description: 'Solution technique pour distribuer l’air dans plusieurs pièces avec un rendu très propre et professionnel.',
    tags: ['Multi-zones', 'Performance', 'Confort homogène'],
    badge: 'Pro'
  },
  {
    title: 'Cassette Plafonnier 4 Voies',
    brand: 'Commercial',
    category: 'Cassette',
    power: '18 000 - 48 000 BTU',
    energy: 'Diffusion 360°',
    use: 'Restaurant, magasin, open space',
    image: '/img/product-3.png',
    description: 'Climatisation plafonnière élégante avec diffusion d’air équilibrée pour les espaces ouverts et professionnels.',
    tags: ['Plafonnier', 'Diffusion large', 'Commercial'],
    badge: 'Business'
  },
  {
    title: 'Cassette Design Compact',
    brand: 'Faux plafond',
    category: 'Cassette',
    power: '18 000 BTU',
    energy: 'Installation plafond',
    use: 'Bureau, salle de réunion',
    image: '/img/product-3.png',
    description: 'Format compact, parfait pour une intégration propre dans les faux plafonds avec un excellent rendu esthétique.',
    tags: ['Compact', 'Élégant', 'Faible bruit'],
    badge: 'Design'
  },
  {
    title: 'Climatiseur Armoire Puissance Plus',
    brand: 'Grand débit',
    category: 'Armoire',
    power: '48 000 - 60 000 BTU',
    energy: 'Très forte puissance',
    use: 'Salle, commerce, événement',
    image: '/img/product-1.png',
    description: 'Un climatiseur vertical robuste pour rafraîchir rapidement les grands volumes et les espaces à forte fréquentation.',
    tags: ['Puissant', 'Événements', 'Grand volume'],
    badge: 'Grand espace'
  },
  {
    title: 'Armoire Usage Intensif',
    brand: 'Professionnel',
    category: 'Armoire',
    power: '60 000 BTU',
    energy: 'Usage intensif',
    use: 'Showroom, salle de fête, atelier',
    image: '/img/product-1.png',
    description: 'Conçue pour les besoins intensifs avec une diffusion forte, stable et adaptée aux environnements exigeants.',
    tags: ['Robuste', 'Grand débit', 'Pro'],
    badge: 'Max performance'
  }
];

const installationSteps = [
  { title: 'Visite & conseil', text: 'Nous analysons la surface, l’exposition, l’isolation et le besoin réel avant de proposer la bonne puissance.' },
  { title: 'Installation propre', text: 'Pose soignée, passage des liaisons, fixation sécurisée et finition professionnelle.' },
  { title: 'Test & garantie', text: 'Mise en service, contrôle du froid/chaud, explication d’utilisation et suivi après installation.' }
];


const reviewItems = [
  {
    initials: 'A',
    name: 'aymane badri',
    meta: '3 avis',
    time: 'il y a 5 mois',
    review: 'Travail sérieux et soigné. Installation du climatiseur faite rapidement et proprement. Très satisfait, je recommande.',
    response: 'Merci pour votre confiance.'
  },
  {
    initials: 'H',
    name: 'Hind El Kadiri',
    meta: '8 avis',
    time: 'il y a 2 mois',
    review: 'Excellent service! Bravo.',
    response: 'Merci pour votre confiance.'
  },
  {
    initials: 'S',
    name: 'Samar Mouradi',
    meta: 'Local Guide · 15 avis · 47 photos',
    time: 'il y a un an',
    review: 'Très bon service produit de bonne qualité svp parfait bonne continuation.',
    response: 'Merci pour votre confiance.'
  }
];

function animationDelay(ms) {
  return { animationDelay: `${ms}ms` };
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenus = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="text-readable relative z-50 px-4 py-4 sm:px-6 md:px-10 lg:px-8 lg:py-6 xl:px-12 2xl:px-16">
      <nav className="flex items-center justify-between gap-4 text-white">
        <a
          href="index.html#accueil"
          aria-label="Accueil"
          onClick={closeMenus}
          className="animate-blur-fade-up flex h-10 shrink-0 items-center md:h-14 lg:h-16 xl:h-20 2xl:h-24"
          style={animationDelay(0)}
        >
          <img
            src="/img/logo.svg"
            alt=""
            className="h-12 w-auto max-w-[175px] object-contain drop-shadow-[0_10px_30px_rgba(255,255,255,0.12)] md:h-16 md:max-w-[235px] lg:h-[72px] lg:max-w-[255px] xl:h-24 xl:max-w-[350px] 2xl:h-28 2xl:max-w-[410px]"
            width="410"
            height="136"
            decoding="async"
            fetchPriority="high"
          />
        </a>

        <div className="hidden items-center gap-3 lg:flex xl:gap-5 2xl:gap-7">
          {navLinks.map((link, index) => {
            if (link.children) {
              const isDropdownOpen = openDropdown === link.label;

              return (
                <div key={link.label} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isDropdownOpen ? null : link.label)}
                    className="animate-blur-fade-up inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[15px] font-semibold text-white transition-colors hover:text-white/80 xl:text-xl 2xl:text-[22px]"
                    style={animationDelay(100 + index * 50)}
                    aria-expanded={isDropdownOpen}
                  >
                    {link.label}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <div
                    className={`absolute left-0 top-full mt-3 min-w-[210px] overflow-hidden rounded-[18px] border border-white/15 bg-slate-950/85 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 ${
                      isDropdownOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
                    }`}
                  >
                    {link.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-extrabold uppercase tracking-wide text-white transition-all hover:bg-[#32b7d8] hover:text-white xl:text-base"
                      >
                        <span>{child.label}</span>
                        <span className="h-2 w-2 rounded-full bg-[#32b7d8] transition-colors group-hover:bg-white" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpenDropdown(null)}
                className="animate-blur-fade-up whitespace-nowrap text-[15px] font-semibold text-white transition-colors hover:text-white/80 xl:text-xl 2xl:text-[22px]"
                style={animationDelay(100 + index * 50)}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center gap-3 sm:flex lg:flex">
          <a
            href="index.html#contact"
            className="liquid-glass animate-blur-fade-up flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white md:px-6 lg:px-7 lg:py-3 lg:text-base xl:px-10 xl:py-3.5 xl:text-xl"
            style={animationDelay(350)}
          >
            <ClipboardCheck className="h-[18px] w-[18px] lg:h-5 lg:w-5 xl:h-6 xl:w-6" />
            Devis
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
          className="liquid-glass animate-blur-fade-up relative flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          style={animationDelay(350)}
        >
          <Menu
            size={20}
            className={`absolute transition-all duration-500 ease-out ${
              isOpen ? 'rotate-180 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
          />
          <X
            size={20}
            className={`absolute transition-all duration-500 ease-out ${
              isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-50 opacity-0'
            }`}
          />
        </button>
      </nav>

      <div
        className={`absolute left-0 right-0 top-[72px] z-40 border-y border-gray-800 bg-gray-900/95 px-4 py-4 shadow-2xl backdrop-blur-lg transition-all duration-500 ease-out sm:px-6 md:px-12 lg:hidden ${
          isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1">
          {navLinks.map((link, index) => {
            if (link.children) {
              const isDropdownOpen = openDropdown === link.label;

              return (
                <div key={link.label} className="rounded-xl">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isDropdownOpen ? null : link.label)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm text-white transition-all duration-500 ease-out hover:bg-gray-800/50 ${
                      isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <div className={`overflow-hidden transition-all duration-300 ${isDropdownOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="ml-3 mt-1 overflow-hidden rounded-xl bg-[#33b6d6] shadow-[0_18px_36px_rgba(0,0,0,0.24)]">
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={closeMenus}
                          className="block border-b border-white/15 px-4 py-3 text-sm font-bold uppercase tracking-wide text-white last:border-b-0 hover:bg-slate-800/20"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenus}
                className={`rounded-lg px-3 py-3 text-sm text-white transition-all duration-500 ease-out hover:bg-gray-800/50 ${
                  isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-gray-800 pt-4 sm:hidden">
          <a
            href="index.html#contact"
            onClick={closeMenus}
            className="liquid-glass flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white"
          >
            <ClipboardCheck size={18} />
            Devis
          </a>
        </div>
      </div>
    </header>
  );
}

function MetadataRow() {
  return (
    <div
      className="animate-blur-fade-up mb-6 flex flex-wrap items-center gap-2 text-xs text-white sm:gap-3 sm:text-sm md:mb-8"
      style={animationDelay(300)}
    >
      <span className="flex items-center gap-2 rounded-full bg-black/25 px-2.5 py-1 font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-sm">
        <Snowflake size={16} className="text-[#60A5FA] sm:h-5 sm:w-5" />
        Classe A+++
      </span>
      <span className="flex items-center gap-2 rounded-full bg-black/25 px-2.5 py-1 font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-sm">
        <Gauge size={16} className="text-[#60A5FA] sm:h-5 sm:w-5" />
        Jusqu'à 40% d'économie
      </span>
      <span className="flex items-center gap-2 rounded-full bg-black/25 px-2.5 py-1 font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-sm">
        <Calendar size={16} className="text-[#60A5FA] sm:h-5 sm:w-5" />
        Garantie 1 ans
      </span>
    </div>
  );
}

function HeroContent() {
  return (
    <section className="text-readable relative z-10 flex flex-1 flex-col justify-end px-4 pb-8 text-white sm:px-6 md:px-12 md:pb-16">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-end">
        <div className="flex-1">
          <MetadataRow />

          <h1
            className="animate-blur-fade-up mb-4 max-w-5xl text-3xl font-normal leading-[0.95] tracking-[-0.04em] sm:text-5xl md:mb-6 md:text-6xl lg:text-7xl"
            style={animationDelay(400)}
          >
            Confort Optimal. Énergie Maîtrisée.
          </h1>

          <p
            className="animate-blur-fade-up mb-6 max-w-2xl text-base font-medium leading-relaxed text-white sm:text-lg md:mb-12 md:text-xl"
            style={animationDelay(500)}
          >
            Des solutions de climatisation performantes pour un confort durable et des économies d'énergie significatives.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              id="devis"
              href="#contact"
              className="animate-blur-fade-up flex items-center gap-2 rounded-full bg-[#60A5FA] px-6 py-2.5 font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#3B82F6] sm:px-8 sm:py-3"
              style={animationDelay(600)}
            >
              <ClipboardCheck size={18} />
              Demander un devis
            </a>
            <a
              href="products.html"
              className="liquid-glass animate-blur-fade-up rounded-full px-6 py-2.5 font-medium text-white sm:px-8 sm:py-3"
              style={animationDelay(700)}
            >
              Voir les produits
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpertiseSection() {
  return (
    <section
      id="climatisation"
      className="relative z-20 overflow-hidden bg-white px-4 py-16 text-slate-950 sm:px-6 md:px-12 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,rgba(255,255,255,0.45)_28%,rgba(255,255,255,0)_62%)]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <h2 className="mb-9 text-3xl font-extrabold uppercase tracking-wide text-slate-950 drop-shadow-[0_2px_18px_rgba(255,255,255,0.55)] sm:text-4xl lg:text-5xl">
          OUR EXPERTISE
        </h2>

        <div className="grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-16">
          {expertiseItems.map((item) => (
            <article key={item.title} className="mx-auto max-w-[310px] text-center">
              <img
                src={item.image}
                alt={item.title}
                className="mx-auto mb-6 aspect-square w-56 rounded-full border border-white/70 object-cover shadow-[0_24px_70px_rgba(14,116,144,0.28)] sm:w-64 lg:w-72"
                width="420"
                height="420"
                loading="lazy"
                decoding="async"
              />
              <h3 className="mb-5 text-xl font-bold text-slate-950">{item.title}</h3>
              <p className="text-sm font-semibold leading-relaxed text-slate-800">{item.text}</p>
            </article>
          ))}
        </div>

        <div
          id="contact"
          className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 font-serif text-xl font-extrabold text-slate-950 underline decoration-slate-950/80 underline-offset-4"
        >
          <a href="tel:0671587878" className="transition-colors hover:text-sky-700">
            06 71 58 78 78
          </a>
          <a href="tel:0523313134" className="transition-colors hover:text-sky-700">
            05 23 31 31 34
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.09] p-3 text-white shadow-[0_30px_100px_rgba(2,8,23,0.38)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-sky-200/40 hover:bg-white/[0.13]">
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-sky-300/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-white via-sky-50 to-slate-100 p-5 shadow-[inset_0_0_42px_rgba(14,116,144,0.10)]">
        <div className="absolute left-4 top-4 z-10 rounded-full bg-slate-950/85 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur">
          {product.badge}
        </div>
        <img
          src={product.image}
          alt={product.title}
          className="h-56 w-full object-contain pt-5 transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="flex flex-1 flex-col px-2 pb-3 pt-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-400/15 px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-sky-100 ring-1 ring-white/10">
            <Snowflake size={14} />
            {product.category}
          </span>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-100 ring-1 ring-emerald-200/10">Sur devis</span>
        </div>

        <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/45">{product.brand}</p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight text-white">{product.title}</h3>
        <p className="mt-4 min-h-[84px] text-sm font-medium leading-relaxed text-white/72">{product.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-semibold text-white/90">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
            <span className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/50">
              <Gauge size={13} /> Puissance
            </span>
            {product.power}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
            <span className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/50">
              <Zap size={13} /> Option
            </span>
            {product.energy}
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 text-sm font-semibold text-white/78">
          <span className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/45">
            <Wind size={13} /> Idéal pour
          </span>
          {product.use}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/75">
              <CheckCircle2 size={13} className="text-sky-200" />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#60A5FA] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_18px_36px_rgba(37,99,235,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#3B82F6]"
          >
            <ClipboardCheck size={18} />
            Demander un devis
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = productItems.filter((product) => {
    const matchesCategory = activeCategory === 'Tous' || product.category === activeCategory;
    const matchesSearch = `${product.title} ${product.brand} ${product.category} ${product.description} ${product.tags.join(' ')}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="produits" className="relative z-20 overflow-hidden bg-[#061427] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_6%,rgba(96,165,250,0.35),transparent_32%),radial-gradient(circle_at_88%_4%,rgba(34,211,238,0.24),transparent_26%),linear-gradient(135deg,#020617_0%,#082f49_50%,#0f172a_100%)]" />
      <div className="pointer-events-none absolute -left-32 top-28 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-36 top-1/2 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-8 sm:px-6 md:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-14">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.22em] text-sky-100 backdrop-blur">
            <Sparkles size={17} />
            Catalogue professionnel
          </div>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Produits de climatisation avec une présentation premium.
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-white/74 sm:text-lg">
            Une page produits réalisée en React TSX avec filtres, recherche, cartes modernes et design cohérent avec l’accueil de Global Energie.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#catalogue" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_18px_36px_rgba(255,255,255,0.16)] transition-transform hover:-translate-y-1">
              <ShoppingBag size={18} />
              Voir le catalogue
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white backdrop-blur transition-colors hover:bg-white/20">
              <PhoneCall size={18} />
              Devis rapide
            </a>
          </div>

          <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              { value: '+8', label: 'modèles présentés', icon: ShoppingBag },
              { value: 'A++', label: 'solutions économiques', icon: Gauge },
              { value: 'Pro', label: 'installation & suivi', icon: ShieldCheck }
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-[24px] border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                  <Icon size={22} className="mb-3 text-sky-200" />
                  <p className="text-3xl font-extrabold">{stat.value}</p>
                  <p className="mt-1 text-sm font-semibold text-white/62">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[500px] lg:min-h-[610px]">
          <div className="absolute inset-4 rounded-[42px] border border-white/15 bg-white/10 shadow-[0_32px_100px_rgba(2,8,23,0.35)] backdrop-blur-2xl" />
          <div className="absolute left-2 top-8 w-[74%] overflow-hidden rounded-[34px] border border-white/20 bg-white p-6 shadow-[0_28px_80px_rgba(2,8,23,0.28)] sm:left-8">
            <img src="/img/product-2.png" alt="Gainable Carrier" className="h-72 w-full object-contain" loading="eager" decoding="async" />
          </div>
          <div className="absolute bottom-16 right-0 w-[54%] overflow-hidden rounded-[30px] border border-white/25 bg-white p-5 shadow-[0_26px_70px_rgba(2,8,23,0.34)]">
            <img src="/img/product-4.png" alt="Split mural" className="h-48 w-full object-contain" loading="eager" decoding="async" />
          </div>
          <div className="absolute bottom-8 left-6 max-w-[260px] rounded-[26px] border border-white/20 bg-slate-950/70 p-5 shadow-[0_22px_60px_rgba(2,8,23,0.36)] backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-sky-100">
              <Award size={18} />
              Choix adapté
            </div>
            <p className="text-sm font-semibold leading-relaxed text-white/74">
              Nous vous aidons à choisir la bonne puissance selon votre espace et votre budget.
            </p>
          </div>
        </div>
      </div>

      <div id="catalogue" className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:px-12 lg:pb-28">
        <div className="mb-8 rounded-[30px] border border-white/15 bg-white/10 p-4 shadow-[0_30px_90px_rgba(2,8,23,0.30)] backdrop-blur-2xl lg:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.22em] text-white/60">
                <Filter size={16} />
                Filtrer les produits
              </div>
              <p className="text-sm font-medium text-white/60">Sélectionnez une catégorie ou cherchez par nom, marque ou utilisation.</p>
            </div>

            <div className="flex flex-1 flex-col gap-3 lg:max-w-4xl lg:flex-row lg:items-center lg:justify-end">
              <label className="relative block w-full lg:max-w-[320px]">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45" />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Chercher un produit..."
                  className="w-full rounded-full border border-white/15 bg-slate-950/40 py-3 pl-12 pr-4 text-sm font-semibold text-white outline-none transition-colors placeholder:text-white/38 focus:border-sky-200/50"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                {productCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                      activeCategory === category
                        ? 'bg-[#60A5FA] text-white shadow-[0_12px_28px_rgba(96,165,250,0.32)]'
                        : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">Catalogue produits</h2>
          <p className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white/70">
            {filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.title} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[30px] border border-white/15 bg-white/10 p-10 text-center backdrop-blur-xl">
            <p className="text-2xl font-extrabold">Aucun produit trouvé</p>
            <p className="mt-2 text-white/65">Essayez une autre catégorie ou un autre mot-clé.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function InstallationDetailSection() {
  return (
    <section id="installation" className="relative z-20 overflow-hidden bg-white px-4 py-16 text-slate-950 sm:px-6 md:px-12 lg:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(14,165,233,0.16),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.35em] text-sky-700">Installation</p>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Pose professionnelle avec finition propre et résultat durable.
          </h2>
          <p className="mt-5 text-lg font-medium leading-8 text-slate-700">
            Global Energie Events vous accompagne depuis le conseil jusqu’à la mise en service. Nous choisissons la bonne puissance, la meilleure position et une installation adaptée à votre espace.
          </p>
          <a
            href="index.html#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-950 px-7 py-3.5 text-base font-extrabold text-white shadow-[0_18px_42px_rgba(15,23,42,0.2)] transition-transform hover:-translate-y-1"
          >
            <Wrench size={19} />
            Réserver une installation
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          {installationSteps.map((step, index) => (
            <article key={step.title} className="group rounded-[28px] border border-slate-100 bg-white p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow-[inset_0_0_24px_rgba(14,165,233,0.16)]">
                {index === 0 ? <ClipboardCheck size={25} /> : index === 1 ? <Wrench size={25} /> : <Zap size={25} />}
              </div>
              <h3 className="text-xl font-extrabold text-slate-950">{step.title}</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseCard({ item }) {
  return (
    <article className="group relative h-[210px] w-[280px] shrink-0 overflow-hidden rounded-[24px] border border-white/50 bg-white/25 shadow-[0_24px_70px_rgba(14,116,144,0.16)] sm:h-[230px] sm:w-[340px] lg:h-[250px] lg:w-[420px]">
      <img
        src={item.image}
        alt={item.title}
        className="h-full w-full object-contain bg-white p-4 transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,18,0.02)_18%,rgba(3,7,18,0.18)_48%,rgba(3,7,18,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white sm:p-6">
        <h3 className="text-2xl font-extrabold leading-tight drop-shadow-[0_8px_22px_rgba(0,0,0,0.35)] sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-2 max-w-[26rem] text-sm font-medium leading-relaxed text-white/90 sm:text-base">
          {item.subtitle}
        </p>
      </div>
    </article>
  );
}

function ShowcaseSection() {
  const topRow = showcaseItems;
  const bottomRow = [...showcaseItems].reverse();
  const repeatedTop = [...topRow, ...topRow, ...topRow, ...topRow];
  const repeatedBottom = [...bottomRow, ...bottomRow, ...bottomRow, ...bottomRow];

  return (
    <section
      id="nos-marques"
      className="relative z-20 overflow-hidden bg-white px-0 py-16 sm:py-20"
    >
      <div className="mx-auto mb-10 max-w-6xl px-4 text-center sm:px-6 md:px-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-sky-800/80">Nos Produits</p>
        <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl lg:text-5xl">
          Découvrez notre gamme de climatisation professionnelle.
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-6">
        <div className="marquee-row">
          <div className="marquee-track marquee-track-right">
            {repeatedTop.map((item, index) => (
              <ShowcaseCard key={`${item.title}-top-${index}`} item={item} />
            ))}
          </div>
        </div>

        <div className="marquee-row">
          <div className="marquee-track marquee-track-left">
            {repeatedBottom.map((item, index) => (
              <ShowcaseCard key={`${item.title}-bottom-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const repeatedReviews = [...reviewItems, ...reviewItems, ...reviewItems, ...reviewItems];

  return (
    <section id="blog" className="relative z-20 overflow-hidden bg-white px-4 py-16 text-slate-900 sm:px-6 md:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              What Our <span className="text-[#e7a044]">Clients</span> Say
            </h2>
            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
              Our clients trust us for reliable & professional HVAC services.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('reviews-track');
                if (el) el.scrollBy({ left: -340, behavior: 'smooth' });
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-colors hover:text-slate-900"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('reviews-track');
                if (el) el.scrollBy({ left: 340, behavior: 'smooth' });
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-colors hover:text-slate-900"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="reviews-marquee-row relative">
          <div id="reviews-track" className="reviews-marquee-track">
            {repeatedReviews.map((item, index) => (
              <article
                key={`${item.name}-${index}`}
                className="min-h-[300px] w-[285px] shrink-0 rounded-[28px] border border-slate-100 bg-[#f8f8f8] p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)] sm:w-[320px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-full text-xl font-bold text-white ${index % 3 === 0 ? 'bg-[#0b72b5]' : index % 3 === 1 ? 'bg-[#0f67a9]' : 'bg-[#d4c6b4] text-slate-700'}`}>
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">{item.name}</h3>
                      <p className="text-sm font-medium text-slate-500">{item.meta}</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-slate-700">⋮</span>
                </div>

                <div className="mt-5 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="fill-[#f6a21a] text-[#f6a21a]" />
                  ))}
                  <span className="ml-1 text-sm font-medium text-slate-500">{item.time}</span>
                </div>

                <p className="mt-4 min-h-[82px] text-base leading-relaxed text-slate-800">{item.review}</p>

                <div className="mt-6 border-l-2 border-slate-300 pl-3 text-sm leading-relaxed text-slate-600">
                  <span className="font-extrabold text-slate-700">Réponse du propriétaire:</span>{' '}
                  {item.response}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PresentationSection() {
  return (
    <section id="a-propos" className="relative z-20 bg-white px-4 py-16 text-slate-950 sm:px-6 md:px-10 lg:py-24 xl:px-12">
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:gap-10 xl:gap-14">
        <div className="order-1 overflow-hidden rounded-[28px] border border-slate-100 bg-slate-100 shadow-[0_28px_80px_rgba(15,23,42,0.12)] lg:order-1 lg:min-h-[560px] xl:min-h-[620px]">
          <video
            src={PRESENTATION_VIDEO_URL}
            className="h-[280px] w-full object-cover sm:h-[360px] md:h-[440px] lg:h-full"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            aria-label="Présentation Global Energie"
          />
        </div>

        <div className="order-2 flex flex-col justify-center text-left lg:order-2 lg:py-6 xl:pr-6">
          <h2 className="text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl lg:text-[3.25rem]">
            Global Energie Events
          </h2>

          <p className="mt-6 text-lg font-medium leading-9 text-slate-700 xl:text-[1.18rem]">
            Chez Globale Énergie, nous plaçons la satisfaction de nos clients au cœur de nos priorités. Notre équipe expérimentée est disponible pour répondre à vos questions, vous conseiller, assurer l’installation et la maintenance de vos équipements. Nous nous engageons à fournir un service personnalisé et à bâtir une relation de confiance durable avec chacun de nos clients.
          </p>

          <ul className="mt-8 space-y-3 text-lg font-semibold text-slate-800">
            {[
              'Conseil personnalisé selon vos besoins',
              'Installation et maintenance professionnelles',
              'Relation de confiance durable avec nos clients'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-white">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="index.html#contact"
            className="mt-10 inline-flex w-fit items-center justify-center rounded-lg bg-sky-600 px-8 py-4 text-base font-bold text-white shadow-[0_16px_36px_rgba(2,132,199,0.22)] transition-colors hover:bg-sky-700"
          >
            Contactez-nous
          </a>
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="footer-black-stylish relative z-20 border-t border-white/10 px-4 py-14 text-white sm:px-6 md:px-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-14">
        <div>
          <h3 className="mb-5 text-2xl font-extrabold text-white">Contact</h3>
          <div className="space-y-3 text-xl font-bold sm:text-2xl">
            <a href="tel:0671587878" className="block transition-colors hover:text-white/80">
              06 71 58 78 78
            </a>
            <a href="tel:0523313134" className="block transition-colors hover:text-white/80">
              05 23 31 31 34
            </a>
          </div>

          <div className="mt-7 space-y-2 text-2xl font-extrabold uppercase tracking-wide">
            <p>Entreprise familiale</p>
            <p>Service professionnel</p>
          </div>

          <div className="mt-7 flex items-center gap-3">
            {[
              { label: 'f', bg: 'bg-[#1877F2]' },
              { label: '▶', bg: 'bg-[#FF0000]' },
              { label: 'G', bg: 'bg-[#4285F4]' },
              { label: '★', bg: 'bg-[#E11D48]' }
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                aria-label="Social link"
                className={`${item.bg} flex h-10 w-10 items-center justify-center rounded text-lg font-bold text-white transition-transform hover:scale-105`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-2xl font-extrabold text-white">Navigation</h3>
          <ul className="space-y-3 text-lg font-semibold">
            {[
              { label: 'Home', href: 'index.html#accueil', icon: House },
              { label: 'About Us', href: 'index.html#a-propos', icon: Building2 },
              { label: 'Contact', href: 'index.html#contact', icon: ClipboardCheck },
              { label: 'Services', href: 'index.html#climatisation', icon: Wrench },
              { label: 'Produits', href: 'products.html', icon: ShoppingBag },
              { label: 'Installation', href: 'index.html#installation', icon: Wrench },
              { label: 'Areas We Serve', href: 'index.html#nos-marques', icon: MapPin }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a href={item.href} className="inline-flex items-center gap-3 transition-colors hover:text-white/80">
                    <Icon size={18} className="text-[#60A5FA]" />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-2xl font-extrabold text-white">Services</h3>
          <ul className="space-y-3 text-lg font-semibold">
            {[
              'Climatisation murale',
              'Gainable & cassette',
              'Installation',
              'Maintenance'
            ].map((item, index) => (
              <li key={item} className="inline-flex items-center gap-3">
                {index === 3 ? <Newspaper size={18} className="text-[#60A5FA]" /> : <Snowflake size={18} className="text-[#60A5FA]" />}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-2xl font-extrabold text-white">Address</h3>
          <div className="space-y-2 text-lg font-semibold leading-relaxed text-white/95">
            <p>Global Energie Events</p>
            <p>Showroom climatisation</p>
            <p>Maroc</p>
          </div>
          <a href="index.html#contact" className="mt-5 inline-flex items-center gap-2 text-lg font-bold text-red-500 transition-colors hover:text-red-400">
            <MapPin size={18} />
            Map & Directions
          </a>
        </div>
      </div>
    </footer>
  );
}


function ProductContactSection() {
  return (
    <section id="contact" className="relative z-20 overflow-hidden bg-[#061427] px-4 pb-20 text-white sm:px-6 md:px-12 lg:pb-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/50 to-transparent" />
      <div className="relative mx-auto max-w-6xl rounded-[32px] border border-white/15 bg-white/10 p-8 text-center shadow-[0_28px_90px_rgba(2,8,23,0.35)] backdrop-blur-xl sm:p-10 lg:p-12">
        <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.3em] text-sky-100">Devis rapide</p>
        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
          Besoin d’un climatiseur ou d’une installation ?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-white/75 sm:text-lg">
          Contactez Global Energie Events pour choisir le bon produit, la bonne puissance et une installation propre.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="tel:0671587878" className="rounded-full bg-[#60A5FA] px-7 py-3 text-lg font-extrabold text-white shadow-[0_18px_36px_rgba(37,99,235,0.28)] transition-colors hover:bg-[#3B82F6]">
            06 71 58 78 78
          </a>
          <a href="tel:0523313134" className="rounded-full border border-white/20 bg-white/10 px-7 py-3 text-lg font-extrabold text-white transition-colors hover:bg-white/20">
            05 23 31 31 34
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductsRoute() {
  return (
    <main className="relative isolate min-h-svh bg-[#061427]">
      <Navbar />
      <ProductsPage />
      <ProductContactSection />
      <FooterSection />
    </main>
  );
}

function HomeRoute() {
  return (

    <main id="accueil" className="relative isolate min-h-svh bg-white">
      <video
        className="hero-video fixed inset-0 z-0 h-full w-full object-cover"
        src={VIDEO_URL}
        width="1920"
        height="1080"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        disableRemotePlayback
        aria-hidden="true"
      />

      <div className="hero-contrast-overlay" aria-hidden="true" />
      <div className="bottom-blur-overlay" aria-hidden="true" />

      <div className="relative z-10 flex min-h-svh w-full flex-col">
        <Navbar />
        <HeroContent />
      </div>

      <ExpertiseSection />
      <InstallationDetailSection />
      <ShowcaseSection />
      <PresentationSection />
      <ReviewsSection />
      <FooterSection />
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.toLowerCase();
  const isProductsPage = path.endsWith('/products.html') || path.endsWith('/products');

  return isProductsPage ? <ProductsRoute /> : <HomeRoute />;
}
