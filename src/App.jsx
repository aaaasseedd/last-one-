import { useEffect, useState } from 'react';
import { Building2, Calendar, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Clock, Gauge, House, Mail, MapPin, Menu, MessageCircle, Newspaper, Phone, Search, Send, Snowflake, Star, Wrench, X } from 'lucide-react';

const VIDEO_URL =
  'https://res.cloudinary.com/dfamlzfp7/video/upload/v1781647448/Scene_Builder_-_Create_a_premium_cinematic_video_inside_a_luxurious_traditional_Moroccan_living_pqofo6.mp4';

const PRESENTATION_VIDEO_URL =
  'https://res.cloudinary.com/dfamlzfp7/video/upload/v1781663593/6f4320f1-4d95-426a-8f75-0177cbb17157_nshqt4.mp4';

const PRODUCTS_HERO_IMAGE_URL =
  'https://res.cloudinary.com/dfamlzfp7/image/upload/v1781705235/Gemini_Generated_Image_xe3jwgxe3jwgxe3j_wjkxqb.png';

const PRODUCT_DETAIL_HERO_IMAGE_URL =
  'https://res.cloudinary.com/dfamlzfp7/image/upload/v1781713565/Gemini_Generated_Image_fx2r2bfx2r2bfx2r_kthqpg.png';

const NOS_MARQUES_HERO_IMAGE_URL =
  'https://res.cloudinary.com/dfamlzfp7/image/upload/v1781716776/Gemini_Generated_Image_buybymbuybymbuyb_eqglwp.png';

const PRODUCTS_SLIDER_VIDEO_URL =
  'https://res.cloudinary.com/dfamlzfp7/video/upload/v1781719550/975f8809-b68d-423d-bebe-c8df707c5d65_wl4irf.mp4';

const PRODUCT_SLIDER_IMAGES = [
  { src: '/img/slider-beko.png', alt: 'Climatisation Beko' },
  { src: '/img/slider-bosch.png', alt: 'Climatisation Bosch' },
  { src: '/img/slider-carrier.png', alt: 'Climatisation Carrier' },
  { src: '/img/slider-fitco.png', alt: 'Climatisation Fitco' },
  { src: '/img/slider-hisense.png', alt: 'Climatisation Hisense' },
  { src: '/img/slider-ingelec.png', alt: 'Climatisation Ingelec' },
  { src: '/img/slider-lg.png', alt: 'Climatisation LG' },
  { src: '/img/slider-midea.png', alt: 'Climatisation Midea' }
];

const brandItems = [
  { name: 'Beko', image: '/img/brand-beko.png', text: 'Climatisation fiable pour maisons, bureaux et petits commerces.' },
  { name: 'Bosch', image: '/img/brand-bosch.png', text: 'Solutions performantes avec une finition professionnelle.' },
  { name: 'Carrier', image: '/img/brand-carrier.png', text: 'Marque reconnue pour les projets résidentiels et professionnels.' },
  { name: 'Fitco', image: '/img/brand-fitco.png', text: 'Choix pratique pour installation, entretien et confort quotidien.' },
  { name: 'Hisense', image: '/img/brand-hisense.png', text: 'Design moderne, confort rapide et bon rapport qualité/prix.' },
  { name: 'Ingelec', image: '/img/brand-ingelec.png', text: 'Matériel adapté aux besoins électriques et climatisation.' },
  { name: 'LG', image: '/img/brand-lg.png', text: 'Technologie moderne, confort silencieux et efficacité énergétique.' },
  { name: 'Midea', image: '/img/brand-midea.png', text: 'Climatiseurs populaires pour chambres, salons et espaces de travail.' }
];

const navLinks = [
  { label: 'Accueil', hash: '#accueil' },
  { label: 'Climatisation', hash: '#climatisation', hasSubmenu: true },
  { label: 'Nos Marques', hash: '#nos-marques' },
  { label: 'Blog', hash: '#blog' },
  { label: 'À propos', hash: '#a-propos' },
  { label: 'Contact', hash: '#contact' }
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
    id: 'climatiseur-armoire',
    title: 'Climatiseur Armoire',
    subtitle: 'Solution verticale puissante pour grands espaces.',
    description: 'Idéal pour les grands volumes, commerces, cafés et salles professionnelles qui demandent une puissance stable.',
    image: '/img/product-1.png'
  },
  {
    id: 'gainable-carrier',
    title: 'Gainable Carrier',
    subtitle: 'Système discret pour une climatisation homogène.',
    description: 'Une solution intégrée et élégante pour diffuser l’air de manière équilibrée dans plusieurs espaces.',
    image: '/img/product-2.png'
  },
  {
    id: 'cassette-plafonnier',
    title: 'Cassette Plafonnier',
    subtitle: 'Diffusion d’air élégante pour bureaux et commerces.',
    description: 'Parfait pour les plafonds professionnels avec une diffusion confortable et une finition moderne.',
    image: '/img/product-3.png'
  },
  {
    id: 'split-mural-midea',
    title: 'Split Mural Midea',
    subtitle: 'Design moderne, confort rapide et faible consommation.',
    description: 'Un choix pratique pour maisons, bureaux et petites boutiques avec installation rapide et confort quotidien.',
    image: '/img/product-4.png'
  }
];

const productCatalog = [
  { id: 'climatiseur-armoire-pro', title: 'Climatiseur Armoire Professionnel', category: 'Armoire', price: 'Sur devis', meta: 'Grande puissance · Installation incluse', image: '/img/product-1.png' },
  { id: 'armoire-grand-espace', title: 'Armoire grande surface froid/chaud', category: 'Armoire', price: 'Sur devis', meta: 'Commerce · Café · Salle', image: '/img/product-1.png' },
  { id: 'gainable-carrier-inverter', title: 'Gainable Carrier Inverter', category: 'Gainable', price: 'Sur devis', meta: 'Discret · Multi-pièces', image: '/img/product-2.png' },
  { id: 'gainable-faux-plafond', title: 'Climatisation gainable faux plafond', category: 'Gainable', price: 'Sur devis', meta: 'Maison · Bureau · Villa', image: '/img/product-2.png' },
  { id: 'cassette-plafonnier-4-voies', title: 'Cassette Plafonnier 4 voies', category: 'Cassette', price: 'Sur devis', meta: 'Diffusion homogène', image: '/img/product-3.png' },
  { id: 'cassette-bureau', title: 'Cassette climatisation pour bureau', category: 'Cassette', price: 'Sur devis', meta: 'Bureau · Showroom', image: '/img/product-3.png' },
  { id: 'split-mural-midea-inverter', title: 'Split Mural Midea Inverter', category: 'Split mural', price: 'Sur devis', meta: 'Économie d’énergie', image: '/img/product-4.png' },
  { id: 'split-mural-maison', title: 'Split mural maison et appartement', category: 'Split mural', price: 'Sur devis', meta: 'Confort rapide', image: '/img/product-4.png' },
  { id: 'installation-climatisation', title: 'Installation climatiseur complète', category: 'Service', price: 'Sur devis', meta: 'Pose propre · Garantie', image: '/img/expertise-2.png' },
  { id: 'maintenance-climatisation', title: 'Maintenance et entretien climatisation', category: 'Service', price: 'Sur devis', meta: 'Nettoyage · Contrôle', image: '/img/expertise-1.png' },
  { id: 'reparation-climatisation', title: 'Réparation et dépannage climatisation', category: 'Service', price: 'Sur devis', meta: 'Diagnostic rapide', image: '/img/expertise-1.png' },
  { id: 'pieces-froid', title: 'Pièces de froid et accessoires', category: 'Accessoires', price: 'Sur devis', meta: 'Matériel professionnel', image: '/img/expertise-3.png' },
  { id: 'support-mural', title: 'Support mural climatiseur', category: 'Accessoires', price: 'Sur devis', meta: 'Fixation extérieure', image: '/img/product-4.png' },
  { id: 'pompe-condensat', title: 'Pompe de relevage condensat', category: 'Accessoires', price: 'Sur devis', meta: 'Évacuation d’eau', image: '/img/product-2.png' },
  { id: 'telecommande-clim', title: 'Télécommande climatisation universelle', category: 'Accessoires', price: 'Sur devis', meta: 'Compatible plusieurs marques', image: '/img/product-4.png' },
  { id: 'thermostat-regulation', title: 'Thermostat et régulation', category: 'Accessoires', price: 'Sur devis', meta: 'Contrôle température', image: '/img/product-3.png' }
];

const PRODUCTS_PER_PAGE = 20;
const WHATSAPP_NUMBER = '212671587878';

const categoryProductImages = {
  'Armoire': ['/img/product-1.png', '/img/slider-carrier.png', '/img/slider-lg.png'],
  'Gainable': ['/img/product-2.png', '/img/slider-bosch.png', '/img/slider-carrier.png'],
  'Cassette': ['/img/product-3.png', '/img/slider-hisense.png', '/img/slider-ingelec.png'],
  'Split mural': ['/img/product-4.png', '/img/slider-midea.png', '/img/slider-beko.png'],
  'Service': ['/img/expertise-2.png', '/img/expertise-1.png', '/img/expertise-3.png'],
  'Accessoires': ['/img/expertise-3.png', '/img/product-4.png', '/img/product-2.png']
};

function getProductImages(product) {
  const categoryImages = categoryProductImages[product.category] || ['/img/product-4.png', '/img/product-2.png', '/img/product-3.png'];
  const images = [product.image, ...categoryImages].filter(Boolean);
  const uniqueImages = [...new Set(images)];
  while (uniqueImages.length < 3) {
    uniqueImages.push('/img/product-4.png');
  }
  return uniqueImages.slice(0, 3).map((src, index) => ({
    src,
    alt: `${product.title} photo ${index + 1}`
  }));
}

function getProductDescription(product) {
  const descriptions = {
    'Armoire': 'Solution verticale puissante pour les grands espaces, les cafés, les magasins et les salles professionnelles. Elle assure un refroidissement rapide, une bonne diffusion d’air et une performance fiable au quotidien.',
    'Gainable': 'Système discret installé dans le faux plafond pour garder une finition élégante. Il diffuse l’air de façon homogène et convient aux villas, bureaux, showrooms et espaces modernes.',
    'Cassette': 'Climatisation plafonnière idéale pour les espaces ouverts. La diffusion multi-directionnelle apporte un confort régulier dans les restaurants, bureaux, magasins et salles de réunion.',
    'Split mural': 'Climatiseur mural chaud/froid pratique pour maison, appartement, chambre, bureau ou petit commerce. Il combine confort rapide, design propre et consommation maîtrisée.',
    'Service': 'Prestation professionnelle réalisée par notre équipe : diagnostic, conseil, installation, maintenance ou dépannage selon votre besoin, avec une finition propre et un accompagnement sérieux.',
    'Accessoires': 'Accessoire ou pièce utile pour compléter, protéger ou améliorer votre installation de climatisation et de froid professionnel.'
  };

  return descriptions[product.category] || 'Produit professionnel sélectionné par Global Energie Events pour répondre à vos besoins de climatisation, froid et confort.';
}

function getProductFeatures(product) {
  const featureMap = {
    'Armoire': ['Grande puissance', 'Chaud / froid', 'Adapté aux grands espaces', 'Conseil et installation disponibles'],
    'Gainable': ['Installation discrète', 'Diffusion homogène', 'Finition faux plafond', 'Solution premium'],
    'Cassette': ['Diffusion 4 voies', 'Design plafonnier', 'Confort pour espaces ouverts', 'Idéal commerce et bureau'],
    'Split mural': ['Silencieux', 'Économie d’énergie', 'Design mural moderne', 'Télécommande incluse'],
    'Service': ['Équipe professionnelle', 'Diagnostic rapide', 'Travail propre', 'Devis personnalisé'],
    'Accessoires': ['Compatible installation clim', 'Matériel professionnel', 'Conseil avant achat', 'Disponible sur demande']
  };

  return featureMap[product.category] || ['Qualité professionnelle', 'Conseil personnalisé', 'Prix sur devis', 'Commande via WhatsApp'];
}

function getProductDetailHref(product) {
  return `./product-detail.html?id=${encodeURIComponent(product.id)}`;
}

function buildProductOrderMessage(product, formData) {
  return [
    'Bonjour Global Energie Events, je veux commander ce produit :',
    `Produit : ${product.title}`,
    `Catégorie : ${product.category}`,
    `Prix : ${product.price}`,
    '',
    'Informations client :',
    `Nom complet : ${formData.fullName || ''}`,
    `Téléphone : ${formData.phone || ''}`,
    `Email : ${formData.email || ''}`,
    `Adresse : ${formData.address || ''}`
  ].join('\n');
}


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

function ProductSearchBox({ value, onChange, className = '' }) {
  return (
    <label className={`group relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-4 h-5 w-5 text-white/70 transition group-focus-within:text-sky-200" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder="Rechercher produit..."
        className="h-12 w-full rounded-full border border-white/20 bg-white/10 pl-12 pr-4 text-sm font-semibold text-white placeholder:text-slate-600 shadow-[0_18px_50px_rgba(0,0,0,0.18)] outline-none backdrop-blur-xl transition focus:border-sky-200/60 focus:bg-white/15 focus:ring-4 focus:ring-sky-300/20 lg:w-64 xl:w-80"
      />
    </label>
  );
}

function Navbar({ productSearch = '', onProductSearchChange }) {

  const [isOpen, setIsOpen] = useState(false);
  const [isClimOpen, setIsClimOpen] = useState(false);
  const currentPath = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
  const isCatalogPage = currentPath.endsWith('products.html');
  const isProductDetailPage = currentPath.endsWith('product-detail.html');
  const isBrandsPage = currentPath.endsWith('nos%20marques.html') || currentPath.endsWith('nos marques.html') || currentPath.endsWith('nos-marques.html');
  const isStandalonePage = isCatalogPage || isProductDetailPage || isBrandsPage;

  const pageHref = (hash) => (isStandalonePage ? `./index.html${hash}` : hash);
  const productHref = (hash = '') => `./products.html${hash}`;

  const climatisationSubmenu = [
    { label: 'Tous les produits', href: productHref('#produits') }
  ];

  function getLinkHref(link) {
    if (link.label === 'Accueil') return isStandalonePage ? './index.html#accueil' : '#accueil';
    if (link.label === 'Nos Marques') return './Nos Marques.html';
    return pageHref(link.hash);
  }

  return (
    <header className="text-readable relative z-50 px-4 py-4 sm:px-6 md:px-10 lg:px-8 lg:py-6 xl:px-12 2xl:px-16">
      <nav className="flex items-center justify-between gap-4 text-white">
        <a
          href={isStandalonePage ? './index.html#accueil' : '#accueil'}
          aria-label="Accueil"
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
          {navLinks.map((link, index) => (
            link.hasSubmenu ? (
              <div key={link.label} className="relative">
                <button
                  type="button"
                  onClick={() => setIsClimOpen((value) => !value)}
                  className="animate-blur-fade-up inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-white transition-colors hover:text-white/80 xl:text-xl 2xl:text-[22px]"
                  style={animationDelay(100 + index * 50)}
                  aria-expanded={isClimOpen}
                >
                  {link.label}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isClimOpen ? 'rotate-180' : ''}`} />
                </button>

                <div
                  className={`absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 overflow-hidden rounded-3xl border border-white/15 bg-slate-950/90 p-3 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl transition-all duration-300 ${
                    isClimOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
                  }`}
                >
                  {climatisationSubmenu.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsClimOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:text-sky-200 xl:text-base"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={link.label}
                href={getLinkHref(link)}
                className="animate-blur-fade-up whitespace-nowrap text-[15px] font-semibold text-white transition-colors hover:text-white/80 xl:text-xl 2xl:text-[22px]"
                style={animationDelay(100 + index * 50)}
              >
                {link.label}
              </a>
            )
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-3 sm:flex lg:flex">
          {isCatalogPage && (
            <ProductSearchBox
              value={productSearch}
              onChange={onProductSearchChange}
              className="animate-blur-fade-up"
            />
          )}
          <a
            href={pageHref('#devis')}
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
          {navLinks.map((link, index) => (
            link.hasSubmenu ? (
              <div key={link.label}>
                <button
                  type="button"
                  onClick={() => setIsClimOpen((value) => !value)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm text-white transition-all duration-500 ease-out hover:bg-gray-800/50 ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span>{link.label}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isClimOpen ? 'rotate-180' : ''}`} />
                </button>

                <div className={`overflow-hidden pl-3 transition-all duration-300 ${isClimOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="mt-1 space-y-1 border-l border-white/10 pl-3">
                    {climatisationSubmenu.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => {
                          setIsOpen(false);
                          setIsClimOpen(false);
                        }}
                        className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-sky-200"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={link.label}
                href={getLinkHref(link)}
                onClick={() => setIsOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm text-white transition-all duration-500 ease-out hover:bg-gray-800/50 ${
                  isOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.label}
              </a>
            )
          ))}
        </div>

        {isCatalogPage && (
          <div className="mt-4 border-t border-gray-800 pt-4 sm:hidden">
            <ProductSearchBox value={productSearch} onChange={onProductSearchChange} className="w-full" />
          </div>
        )}

        <div className="mt-4 flex items-center gap-3 border-t border-gray-800 pt-4 sm:hidden">
          <a
            href={pageHref('#devis')}
            onClick={() => setIsOpen(false)}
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
  const currentPath = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
  const isProductsPage = currentPath.endsWith('products.html');
  const isProductDetailPage = currentPath.endsWith('product-detail.html');
  const isBrandsPage = currentPath.endsWith('nos%20marques.html') || currentPath.endsWith('nos marques.html') || currentPath.endsWith('nos-marques.html');
  const primaryHref = isProductDetailPage ? '#detail-produit' : isProductsPage ? '#produits' : isBrandsPage ? '#marques' : '#contact';
  const secondaryHref = isProductDetailPage ? './products.html#produits' : isProductsPage ? '#produits' : isBrandsPage ? './products.html#produits' : '#climatisation';
  const sectionSpacing = isProductDetailPage
    ? 'px-4 pb-6 pt-4 sm:px-6 md:px-12 md:pb-10 md:pt-6'
    : 'px-4 pb-8 sm:px-6 md:px-12 md:pb-16';
  const titleSize = isProductDetailPage
    ? 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl'
    : isBrandsPage
      ? 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl'
      : 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl';
  const paragraphSpacing = isProductDetailPage ? 'mb-5 md:mb-7' : 'mb-6 md:mb-12';
  const title = isBrandsPage ? 'Nos Marques de Climatisation.' : 'Confort Optimal. Énergie Maîtrisée.';
  const description = isBrandsPage
    ? 'Découvrez les marques disponibles chez Global Energie Events : Beko, Bosch, Carrier, LG, Midea, Hisense et plus, avec conseil, installation et service professionnel.'
    : "Des solutions de climatisation performantes pour un confort durable et des économies d'énergie significatives.";
  const primaryLabel = isBrandsPage ? 'Voir les marques' : 'Demander un devis';
  const secondaryLabel = isProductDetailPage ? 'Retour produits' : isBrandsPage ? 'Voir les produits' : 'En savoir plus';

  return (
    <section className={`text-readable relative z-10 flex flex-1 flex-col justify-end text-white ${sectionSpacing}`}>
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-end">
        <div className="flex-1">
          <MetadataRow />

          <h1
            className={`animate-blur-fade-up mb-4 max-w-5xl font-normal leading-[0.95] tracking-[-0.04em] md:mb-6 ${titleSize}`}
            style={animationDelay(400)}
          >
            {title}
          </h1>

          <p
            className={`animate-blur-fade-up max-w-2xl text-base font-medium leading-relaxed text-white sm:text-lg md:text-xl ${paragraphSpacing}`}
            style={animationDelay(500)}
          >
            {description}
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              id="devis"
              href={primaryHref}
              className="animate-blur-fade-up flex items-center gap-2 rounded-full bg-[#60A5FA] px-6 py-2.5 font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#3B82F6] sm:px-8 sm:py-3"
              style={animationDelay(600)}
            >
              <ClipboardCheck size={18} />
              {primaryLabel}
            </a>
            <a
              href={secondaryHref}
              className="liquid-glass animate-blur-fade-up rounded-full px-6 py-2.5 font-medium text-white sm:px-8 sm:py-3"
              style={animationDelay(700)}
            >
              {secondaryLabel}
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

function ProductsSliderSection() {
  return (
    <section className="relative z-20 overflow-hidden bg-white px-0 py-4 sm:py-6" aria-label="Vidéo des produits climatisation">
      <div className="group relative mx-auto w-full max-w-[1400px] overflow-hidden bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
        <div className="relative h-[360px] w-full bg-slate-950 sm:h-[460px] lg:h-[560px] xl:h-[620px]">
          <video
            className="absolute inset-0 h-full w-full object-cover object-center"
            src={PRODUCTS_SLIDER_VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Présentation vidéo des produits de climatisation"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.2))]" />
        </div>
      </div>
    </section>
  );
}

function ProductsPageSection({ productSearch = '' }) {
  const [currentPage, setCurrentPage] = useState(1);
  const query = productSearch.trim().toLowerCase();
  const filteredProducts = productCatalog.filter((item) => {
    if (!query) return true;
    return `${item.title} ${item.category} ${item.meta}`.toLowerCase().includes(query);
  });
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const firstProductIndex = (safeCurrentPage - 1) * PRODUCTS_PER_PAGE;
  const visibleProducts = filteredProducts.slice(firstProductIndex, firstProductIndex + PRODUCTS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [productSearch]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section id="produits" className="relative z-20 overflow-hidden bg-white px-3 py-10 text-slate-950 sm:px-6 md:px-10 lg:px-12 lg:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(14,165,233,0.11),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(49,46,129,0.10),transparent_28%)]" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.35em] text-sky-800/80">Produits</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
              Tous les produits
            </h2>
          </div>
          <p className="text-sm font-bold text-slate-500">
            20 produits par page · Page {safeCurrentPage}/{totalPages} · {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {visibleProducts.map((item) => (
                <article
                  id={item.id}
                  key={item.id}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,23,42,0.14)]"
                >
                  <a
                    href={getProductDetailHref(item)}
                    className="block"
                    aria-label={`Voir les détails de ${item.title}`}
                  >
                    <div className="relative flex aspect-square items-center justify-center bg-slate-50 p-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute left-2 top-2 rounded-full bg-white/95 px-2 py-1 text-[10px] font-extrabold uppercase text-sky-700 shadow">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3">
                      <h3 className="product-title-clamp min-h-[38px] text-[13px] font-bold leading-snug text-slate-900 sm:text-sm">
                        {item.title}
                      </h3>
                      <p className="mt-1 truncate text-[11px] font-semibold text-slate-500">{item.meta}</p>
                      <div className="mt-3">
                        <p className="text-base font-extrabold text-slate-950">{item.price}</p>
                        <p className="mt-1 text-[11px] font-bold text-sky-700">Voir détails et commander</p>
                      </div>
                    </div>
                  </a>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-[0_14px_40px_rgba(15,23,42,0.08)] backdrop-blur md:flex-row">
                <p className="text-sm font-bold text-slate-500">
                  Affichage {firstProductIndex + 1}-{Math.min(firstProductIndex + PRODUCTS_PER_PAGE, filteredProducts.length)} sur {filteredProducts.length}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={safeCurrentPage === 1}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:border-sky-300 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Précédent
                  </button>

                  {pageNumbers.map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`h-10 w-10 rounded-full text-sm font-extrabold transition ${
                        page === safeCurrentPage
                          ? 'bg-sky-600 text-white shadow-[0_10px_26px_rgba(2,132,199,0.28)]'
                          : 'border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={safeCurrentPage === totalPages}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-extrabold text-slate-700 transition hover:border-sky-300 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Suivant
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <h3 className="text-2xl font-extrabold text-slate-950">Aucun produit trouvé</h3>
            <p className="mt-3 text-base font-semibold text-slate-500">Essayez un autre mot dans la recherche.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductDetailPageSection() {
  const productId = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('id') : '';
  const product = productCatalog.find((item) => item.id === productId) || productCatalog[0];
  const images = getProductImages(product);
  const [activeImage, setActiveImage] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: ''
  });

  useEffect(() => {
    setActiveImage(0);
  }, [product.id]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((index) => (index + 1) % images.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [images.length, product.id]);

  function updateField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value
    }));
  }

  function handleOrderSubmit(event) {
    event.preventDefault();
    const message = buildProductOrderMessage(product, formData);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="detail-produit" className="relative z-20 overflow-hidden bg-white px-4 py-12 text-slate-950 sm:px-6 md:px-10 lg:px-12 lg:py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(14,165,233,0.12),transparent_26%),radial-gradient(circle_at_90%_10%,rgba(30,41,59,0.09),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl">
        <a href="./products.html#produits" className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-sm transition hover:border-sky-200 hover:text-sky-700">
          <ChevronLeft size={18} />
          Retour aux produits
        </a>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
            <div className="relative flex aspect-[4/3] items-center justify-center bg-slate-50 p-6">
              {images.map((image, index) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  className={`absolute inset-0 h-full w-full object-contain p-8 transition-all duration-700 ${
                    index === activeImage ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                  }`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              ))}
              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-sky-700 shadow">
                {product.category}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`flex aspect-square items-center justify-center rounded-2xl border bg-slate-50 p-2 transition ${
                    index === activeImage ? 'border-sky-500 ring-4 ring-sky-100' : 'border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <img src={image.src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.35em] text-sky-800/80">Détails produit</p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {product.title}
            </h1>
            <p className="mt-4 text-lg font-semibold text-slate-600">{product.meta}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-slate-950 px-4 py-2 text-sm font-extrabold text-white">{product.price}</span>
              <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-extrabold text-sky-800">{product.category}</span>
              <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-extrabold text-emerald-800">Commande WhatsApp</span>
            </div>

            <p className="mt-7 text-base font-medium leading-8 text-slate-700 sm:text-lg">
              {getProductDescription(product)}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {getProductFeatures(product).map((feature) => (
                <div key={feature} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">✓</span>
                  <span className="text-sm font-bold text-slate-700">{feature}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleOrderSubmit} className="mt-8 rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] sm:p-6">
              <div className="mb-5">
                <h2 className="text-2xl font-extrabold text-slate-950">Informations de commande</h2>
                <p className="mt-2 text-sm font-semibold text-slate-500">Remplissez vos informations puis envoyez la commande directement sur WhatsApp.</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Nom complet</span>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={(event) => updateField('fullName', event.target.value)}
                    required
                    placeholder="Votre nom complet"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Numéro de téléphone</span>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    required
                    placeholder="06 00 00 00 00"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    required
                    placeholder="exemple@email.com"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-slate-700">Adresse</span>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={(event) => updateField('address', event.target.value)}
                    required
                    placeholder="Ville, quartier, adresse"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-6 py-4 text-base font-extrabold text-white shadow-[0_16px_36px_rgba(22,163,74,0.25)] transition hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Commander via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


function BrandImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % PRODUCT_SLIDER_IMAGES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const goToSlide = (index) => setActiveSlide(index);
  const previousSlide = () => setActiveSlide((current) => (current - 1 + PRODUCT_SLIDER_IMAGES.length) % PRODUCT_SLIDER_IMAGES.length);
  const nextSlide = () => setActiveSlide((current) => (current + 1) % PRODUCT_SLIDER_IMAGES.length);

  return (
    <div className="mb-12 overflow-hidden rounded-[34px] border border-slate-200 bg-white shadow-[0_28px_90px_rgba(15,23,42,0.18)]">
      <div className="group relative h-[360px] w-full overflow-hidden bg-slate-950 sm:h-[520px] lg:h-[650px] xl:h-[760px]">
        {PRODUCT_SLIDER_IMAGES.map((slide, index) => (
          <img
            key={`${slide.src}-brand-slide`}
            src={slide.src}
            alt={slide.alt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              activeSlide === index ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-8 opacity-0 scale-[1.03]'
            }`}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.16))]" />

        <button
          type="button"
          onClick={previousSlide}
          className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/92 text-[#3819c9] shadow-[0_14px_30px_rgba(15,23,42,0.22)] backdrop-blur transition hover:scale-105 hover:bg-white sm:left-6 sm:h-12 sm:w-12"
          aria-label="Image précédente"
        >
          <ChevronLeft size={24} strokeWidth={3} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/92 text-[#3819c9] shadow-[0_14px_30px_rgba(15,23,42,0.22)] backdrop-blur transition hover:scale-105 hover:bg-white sm:right-6 sm:h-12 sm:w-12"
          aria-label="Image suivante"
        >
          <ChevronRight size={24} strokeWidth={3} />
        </button>

        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/30 px-3 py-2 backdrop-blur sm:bottom-6">
          {PRODUCT_SLIDER_IMAGES.map((slide, index) => (
            <button
              key={`${slide.src}-brand-dot`}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-2.5 rounded-full transition-all ${activeSlide === index ? 'w-8 bg-white' : 'w-2.5 bg-white/55 hover:bg-white/80'}`}
              aria-label={`Afficher ${slide.alt}`}
              aria-current={activeSlide === index ? 'true' : 'false'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function BrandsPageSection() {

  return (
    <section id="marques" className="relative z-20 overflow-hidden bg-white px-4 py-14 text-slate-950 sm:px-6 md:px-10 lg:px-12 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(14,165,233,0.13),transparent_28%),radial-gradient(circle_at_88%_18%,rgba(15,23,42,0.09),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.35em] text-sky-800/80">Nos Marques</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Des marques fiables pour chaque besoin de climatisation.
            </h2>
            <p className="mt-5 text-base font-semibold leading-8 text-slate-600 sm:text-lg">
              Global Energie Events vous accompagne dans le choix de la marque adaptée à votre maison, bureau, commerce ou projet professionnel.
            </p>
          </div>

          <a
            href="https://wa.me/212671587878?text=Bonjour%20Global%20Energie%20Events,%20je%20veux%20plus%20d'informations%20sur%20vos%20marques"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 text-sm font-extrabold text-white shadow-[0_16px_36px_rgba(22,163,74,0.25)] transition hover:bg-green-700"
          >
            <MessageCircle size={19} />
            Demander sur WhatsApp
          </a>
        </div>

        <BrandImageSlider />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {brandItems.map((brand) => (
            <article key={brand.name} className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_55px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_26px_80px_rgba(14,165,233,0.16)]">
              <div className="flex aspect-[4/3] items-center justify-center bg-slate-50 p-5">
                <img src={brand.image} alt={brand.name} className="h-full w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy" decoding="async" />
              </div>
              <div className="p-5">
                <h3 className="text-2xl font-extrabold text-slate-950">{brand.name}</h3>
                <p className="mt-3 min-h-[72px] text-sm font-semibold leading-7 text-slate-600">{brand.text}</p>
                <a href="./products.html#produits" className="mt-5 inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-extrabold text-sky-700 transition hover:bg-sky-100">
                  Voir les produits
                  <ChevronRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {[
            { icon: Star, title: 'Marques reconnues', text: 'Une sélection de marques connues pour la climatisation résidentielle et professionnelle.' },
            { icon: Wrench, title: 'Installation disponible', text: 'Nous pouvons vous conseiller et installer votre climatiseur avec une finition propre.' },
            { icon: Phone, title: 'Conseil rapide', text: 'Envoyez votre besoin sur WhatsApp et recevez une orientation adaptée à votre espace.' }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-[0_18px_55px_rgba(15,23,42,0.06)]">
                <span className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-sky-600 p-3 text-white shadow-[0_14px_30px_rgba(14,165,233,0.25)]">
                  <Icon size={24} />
                </span>
                <h3 className="text-xl font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm font-semibold leading-7 text-slate-600">{item.text}</p>
              </div>
            );
          })}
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

function ContactSection() {
  const whatsappNumber = '212671587878';

  function handleContactSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name') || 'Client';
    const phone = formData.get('phone') || 'Non renseigné';
    const service = formData.get('service') || 'Demande de devis';
    const message = formData.get('message') || 'Je souhaite plus d’informations.';
    const whatsappMessage = encodeURIComponent(
      `Bonjour Global Energie Events,

Nom: ${name}
Téléphone: ${phone}
Service: ${service}
Message: ${message}`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank', 'noopener,noreferrer');
  }

  const contactCards = [
    {
      icon: Phone,
      title: 'Téléphone',
      text: 'Appelez-nous pour un devis ou une intervention.',
      link: 'tel:0671587878',
      label: '06 71 58 78 78'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      text: 'Envoyez votre demande avec photos si nécessaire.',
      link: 'https://wa.me/212671587878',
      label: 'Discuter maintenant'
    },
    {
      icon: Clock,
      title: 'Disponibilité',
      text: 'Conseil, installation, entretien et réparation.',
      link: '#devis',
      label: 'Demander un devis'
    }
  ];

  return (
    <section id="contact" className="relative z-20 overflow-hidden bg-white px-4 py-16 text-slate-950 sm:px-6 md:px-12 lg:py-24">
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-sky-700">Contact</p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Contactez Global Energie Events
          </h2>
          <p className="mt-5 text-lg font-medium leading-relaxed text-slate-600">
            Besoin d’un climatiseur, d’une installation ou d’un dépannage ? Envoyez votre demande et notre équipe vous répond rapidement.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            {contactCards.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex gap-4 rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-[0_12px_28px_rgba(14,165,233,0.28)]">
                    <Icon size={22} />
                  </span>
                  <span>
                    <span className="block text-lg font-extrabold text-slate-950">{item.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.text}</span>
                    <span className="mt-3 inline-block text-base font-bold text-sky-700 group-hover:text-sky-600">{item.label}</span>
                  </span>
                </a>
              );
            })}

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="mb-4 flex items-center gap-3">
                <MapPin className="text-sky-700" size={22} />
                <h3 className="text-lg font-extrabold">Localisation</h3>
              </div>
              <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white">
                <iframe
                  title="Carte Global Energie Events"
                  src="https://www.google.com/maps?q=Global%20Energie%20Events%20Maroc&output=embed"
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="rounded-[32px] border border-slate-200 bg-white p-6 text-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)] sm:p-8 lg:p-10">
            <div className="mb-8 flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">Demande de contact</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                  Remplissez le formulaire, il sera envoyé directement sur WhatsApp.
                </p>
              </div>
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 sm:flex">
                <Mail size={24} />
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700">Nom complet</span>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Votre nom"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-700">Téléphone</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="06 00 00 00 00"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Service demandé</span>
              <select
                name="service"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
              >
                <option>Demande de devis</option>
                <option>Installation climatiseur</option>
                <option>Entretien et maintenance</option>
                <option>Réparation / dépannage</option>
                <option>Pièces de froid et matériel électrique</option>
              </select>
            </label>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-bold text-slate-700">Message</span>
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Expliquez votre besoin..."
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-950 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </label>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-4 text-base font-extrabold text-white shadow-[0_16px_36px_rgba(2,132,199,0.28)] transition hover:bg-sky-700"
              >
                <Send size={18} />
                Envoyer sur WhatsApp
              </button>
              <a
                href="tel:0523313134"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 px-6 py-4 text-base font-extrabold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
              >
                <Phone size={18} />
                Appeler
              </a>
            </div>
          </form>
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
            href="#contact"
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
              { label: 'Home', href: '#accueil', icon: House },
              { label: 'About Us', href: '#a-propos', icon: Building2 },
              { label: 'Contact', href: '#contact', icon: ClipboardCheck },
              { label: 'Services', href: '#climatisation', icon: Wrench },
              { label: 'Areas We Serve', href: './Nos Marques.html', icon: MapPin }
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
              'Air Conditioning',
              'Heating',
              'HVAC Services',
              'Indoor Air Quality'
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
          <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-lg font-bold text-red-500 transition-colors hover:text-red-400">
            <MapPin size={18} />
            Map & Directions
          </a>
        </div>
      </div>
    </footer>
  );
}

function HeroShell({ children, productSearch = '', onProductSearchChange }) {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
  const isProductDetailPage = currentPath.endsWith('product-detail.html');
  const isCatalogPage = currentPath.endsWith('products.html');
  const isBrandsPage = currentPath.endsWith('nos%20marques.html') || currentPath.endsWith('nos marques.html') || currentPath.endsWith('nos-marques.html');
  const isStaticImageHeroPage = isCatalogPage || isProductDetailPage || isBrandsPage;
  const heroHeightClass = isProductDetailPage ? 'min-h-[52svh] md:min-h-[50svh]' : 'min-h-svh';
  const heroImage = isProductDetailPage ? PRODUCT_DETAIL_HERO_IMAGE_URL : isBrandsPage ? NOS_MARQUES_HERO_IMAGE_URL : PRODUCTS_HERO_IMAGE_URL;

  return (
    <main id="accueil" className="relative isolate min-h-svh bg-white">
      {isStaticImageHeroPage ? (
        <img
          className="hero-video fixed inset-0 z-0 h-full w-full object-cover"
          src={heroImage}
          alt=""
          width="1920"
          height="1080"
          decoding="async"
          fetchPriority="high"
          aria-hidden="true"
        />
      ) : (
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
      )}

      <div className="hero-contrast-overlay" aria-hidden="true" />
      <div className="bottom-blur-overlay" aria-hidden="true" />

      <div className={`relative z-10 flex w-full flex-col ${heroHeightClass}`}>
        <Navbar productSearch={productSearch} onProductSearchChange={onProductSearchChange} />
        <HeroContent />
      </div>

      {children}
    </main>
  );
}

export default function App() {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname.toLowerCase() : '';
  const isProductsPage = currentPath.endsWith('products.html');
  const isProductDetailPage = currentPath.endsWith('product-detail.html');
  const isBrandsPage = currentPath.endsWith('nos%20marques.html') || currentPath.endsWith('nos marques.html') || currentPath.endsWith('nos-marques.html');
  const [productSearch, setProductSearch] = useState('');

  if (isProductDetailPage) {
    return (
      <HeroShell>
        <ProductDetailPageSection />
        <FooterSection />
      </HeroShell>
    );
  }

  if (isBrandsPage) {
    return (
      <HeroShell>
        <BrandsPageSection />
        <FooterSection />
      </HeroShell>
    );
  }

  if (isProductsPage) {
    return (
      <HeroShell productSearch={productSearch} onProductSearchChange={setProductSearch}>
        <ProductsSliderSection />
        <ProductsPageSection productSearch={productSearch} />
        <FooterSection />
      </HeroShell>
    );
  }

  return (
    <HeroShell>
      <ExpertiseSection />
      <ShowcaseSection />
      <PresentationSection />
      <ReviewsSection />
      <ContactSection />
      <FooterSection />
    </HeroShell>
  );
}
