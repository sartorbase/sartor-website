import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  Camera,
  CheckCircle2,
  Globe2,
  Loader2,
  MessageCircle,
  Plane,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  Video,
  AlertCircle,
} from 'lucide-react';
import { LazyImage } from '../atoms/LazyImage';
import { SectionHeading } from '../atoms/SectionHeading';
import { buildWhatsAppLink } from '../../services/analytics';
import { saveLeadToSupabase } from '../../services/supabase';
import { SITE_CONFIG } from '../../config/site';

const PAGE_TITLE =
  'Global Bespoke Tailoring | Custom Wool Coats, Blazers & Maxi Dresses | Sartor';
const PAGE_DESCRIPTION =
  'Order custom-tailored wool coats, blazers, and maxi dresses made to your exact measurements. 50/50 milestone process with pre-dispatch video verification and express shipping to US, UK, Canada & Australia.';
const CANONICAL_URL = 'https://sartor.pk/global-tailoring';
const OG_IMAGE_PATH = '/images/global-double-breasted-wool-coat.jpg';

const COUNTRIES = ['Australia', 'UK', 'US', 'Canada', 'UAE', 'Other'] as const;
const GARMENT_TYPES = [
  'Wool Coat',
  'Blazer/Suit',
  'Maxi Dress',
  'Bridal/Couture',
  'Other',
] as const;

type CountryOption = (typeof COUNTRIES)[number];
type GarmentOption = (typeof GARMENT_TYPES)[number];

interface SilhouetteItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  garmentOption: GarmentOption;
  imageSrc: string;
  imageAlt: string;
  details: string[];
}

const SILHOUETTES: SilhouetteItem[] = [
  {
    id: 'wool-coats',
    title: 'Double-Breasted Long Wool Coats',
    subtitle: 'Outerwear Architecture',
    description:
      'Structured shoulders, clean lapel proportions, full lining, and custom sleeve/hem lengths.',
    garmentOption: 'Wool Coat',
    imageSrc: '/images/global-double-breasted-wool-coat.jpg',
    imageAlt:
      'Custom-tailored dark charcoal double-breasted long wool coat crafted to exact measurements by Sartor atelier',
    details: [
      'Hand-shaped lapel roll & collar stand',
      'Full breathable inner lining',
      'Exact tall, petite, or standard sleeve & hem length',
    ],
  },
  {
    id: 'blazers-suits',
    title: 'Tailored Blazers & Suits',
    subtitle: 'Modern Power Tailoring',
    description:
      'Sharp modern cuts designed for workwear and formal occasions.',
    garmentOption: 'Blazer/Suit',
    imageSrc: '/images/global-tailored-blazer-suit.jpg',
    imageAlt:
      'Bespoke navy tailored blazer and structured suit jacket with sharp shoulder lines by Sartor',
    details: [
      'Balanced chest, waist suppression & back drape',
      'Clean shoulder pitch matched to your posture',
      'Internal seam allowance for future refinements',
    ],
  },
  {
    id: 'maxi-dresses',
    title: 'Custom Maxi Dresses & Evening Wear',
    subtitle: 'Fluid Couture Drape',
    description:
      'Precision bodice fitting and drape tailored for tall, petite, or standard frames.',
    garmentOption: 'Maxi Dress',
    imageSrc: '/images/global-custom-maxi-dress.jpg',
    imageAlt:
      'Custom-fitted floor-length evening maxi dress with precision bodice tailoring by Sartor',
    details: [
      'Dart placement calibrated to torso length',
      'Bias or straight fall matched to fabric weight',
      'Floor-skimming hem measured to your heel height',
    ],
  },
];

const MILESTONE_STEPS = [
  {
    stepNumber: '01',
    title: 'Design & Digital Measurements',
    label: 'Step 1',
    description:
      'Share your reference photos and complete our guided measurement checklist (with an optional quick WhatsApp video check before cutting).',
    icon: Ruler,
    highlight: 'Optional WhatsApp video fit check before cutting',
  },
  {
    stepNumber: '02',
    title: '50% Deposit & Master Crafting',
    label: 'Step 2',
    description:
      'A 50% milestone deposit locks in fabric sourcing and cutting by our master tailors. We build generous inner seam allowances (1–1.5 inches) so future tweaks are effortless.',
    icon: Scissors,
    highlight: '1–1.5 in inner seam allowance built into every piece',
  },
  {
    stepNumber: '03',
    title: 'Visual Verification, Final 50% & Express Dispatch',
    label: 'Step 3',
    description:
      'Review high-resolution photos and a tape-measure video of your finished garment before paying the remaining 50%. We then dispatch directly via express international courier with live tracking.',
    icon: Video,
    highlight: 'Approve finished garment on video before final 50%',
  },
];

const GUARANTEE_PILLARS = [
  {
    title: 'Pre-dispatch photo & tape-measure approval',
    description:
      'Before your parcel leaves Lahore, you receive crisp high-resolution photographs and a live tape-measure video verifying key dimensions against your submitted profile.',
    icon: Camera,
  },
  {
    title: 'Express tracked international shipping (US, UK, Canada, Australia)',
    description:
      'Dispatched directly from our atelier via express international courier with end-to-end live tracking straight to your doorstep.',
    icon: Plane,
  },
  {
    title: 'Built-in seam allowance buffer for easy local tailoring adjustments',
    description:
      'Every coat, blazer, and maxi dress includes 1–1.5 inches of finished internal seam allowance so minor future adjustments by any local tailor remain simple.',
    icon: ShieldCheck,
  },
];

export const GlobalTailoringLandingPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [country, setCountry] = useState<CountryOption>('Australia');
  const [garmentType, setGarmentType] = useState<GarmentOption>('Wool Coat');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    country: CountryOption;
    garmentType: GarmentOption;
    contact: string;
  } | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = PAGE_TITLE;

    const setMetaTag = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMetaTag('name', 'description', PAGE_DESCRIPTION);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:title', PAGE_TITLE);
    setMetaTag('property', 'og:description', PAGE_DESCRIPTION);
    setMetaTag('property', 'og:url', CANONICAL_URL);
    setMetaTag('property', 'og:image', `https://sartor.pk${OG_IMAGE_PATH}`);
    setMetaTag(
      'property',
      'og:image:alt',
      'Sartor bespoke double-breasted wool coat tailored to exact measurements'
    );
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', PAGE_TITLE);
    setMetaTag('name', 'twitter:description', PAGE_DESCRIPTION);
    setMetaTag('name', 'twitter:image', `https://sartor.pk${OG_IMAGE_PATH}`);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', CANONICAL_URL);

    const schemaId = 'global-tailoring-structured-data';
    let scriptEl = document.getElementById(schemaId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Global Bespoke Western Tailoring',
      serviceType: 'Custom Tailored Wool Coats, Blazers, Suits & Maxi Dresses',
      url: CANONICAL_URL,
      description: PAGE_DESCRIPTION,
      provider: {
        '@type': 'ClothingStore',
        name: 'SARTOR Bespoke Atelier',
        url: 'https://sartor.pk',
        telephone: SITE_CONFIG.whatsapp.display,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${SITE_CONFIG.address.shop}, ${SITE_CONFIG.address.market}, ${SITE_CONFIG.address.locality}`,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.province,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: 'PK',
        },
      },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Country', name: 'United Arab Emirates' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Signature Global Silhouettes',
        itemListElement: SILHOUETTES.map((item) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: item.title,
            description: item.description,
          },
        })),
      },
    });

    const breadcrumbSchemaId = 'primary-breadcrumb-structured-data';
    let breadcrumbEl = document.getElementById(breadcrumbSchemaId);
    if (!breadcrumbEl) {
      breadcrumbEl = document.createElement('script');
      breadcrumbEl.id = breadcrumbSchemaId;
      breadcrumbEl.setAttribute('type', 'application/ld+json');
      document.head.appendChild(breadcrumbEl);
    }
    breadcrumbEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': 'https://www.sartor.pk/global-tailoring#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.sartor.pk/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Global Tailoring',
          item: 'https://www.sartor.pk/global-tailoring',
        },
      ],
    });

    return () => {
      const existing = document.getElementById(schemaId);
      if (existing) existing.remove();
      const existingBreadcrumb = document.getElementById(breadcrumbSchemaId);
      if (existingBreadcrumb) existingBreadcrumb.remove();
    };
  }, []);

  const heroWhatsAppUrl = buildWhatsAppLink(
    `Assalam-o-Alaikum Sartor Atelier,
I am inquiring about Global Bespoke Western Tailoring (Wool Coat / Blazer / Maxi Dress).
Please share timeline, fabric guidance, and how the 50/50 milestone process works.`,
    'global_tailoring_hero'
  );

  const scrollToForm = (preselectedGarment?: GarmentOption) => {
    if (preselectedGarment) {
      setGarmentType(preselectedGarment);
      setSubmittedRecord(null);
    }
    if (typeof document !== 'undefined') {
      const formEl = document.getElementById('quote-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName) {
      setErrorMessage('Please enter your name so our master tailor knows how to address you.');
      return;
    }

    if (!trimmedContact || trimmedContact.length < 5) {
      setErrorMessage('Please enter a valid email address or WhatsApp number.');
      return;
    }

    const isEmail = trimmedContact.includes('@');
    const fittingGoalParts = [`[Garment: ${garmentType}]`];
    if (trimmedNotes) {
      fittingGoalParts.push(trimmedNotes);
    }

    setIsSubmitting(true);
    try {
      const result = await saveLeadToSupabase({
        full_name: trimmedName,
        email: isEmail ? trimmedContact : '',
        phone: isEmail ? '' : trimmedContact,
        city: country,
        fitting_goal: fittingGoalParts.join(' '),
        source: 'global_tailoring',
      });

      if (!result.success) {
        setErrorMessage(
          'We could not submit your quote request right now. Please try again or reach us directly on WhatsApp.'
        );
        return;
      }

      setSubmittedRecord({
        name: trimmedName,
        country,
        garmentType,
        contact: trimmedContact,
      });
      setName('');
      setContact('');
      setNotes('');
    } catch {
      setErrorMessage(
        'A network error occurred while saving your inquiry. Please try again or contact us on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const followUpWhatsAppUrl = submittedRecord
    ? buildWhatsAppLink(
        `Assalam-o-Alaikum Sartor Atelier,
I just submitted a Global Bespoke Tailoring quote request.
• Name: ${submittedRecord.name}
• Country: ${submittedRecord.country}
• Garment: ${submittedRecord.garmentType}
• Contact: ${submittedRecord.contact}`,
        'global_tailoring_form_confirmation'
      )
    : heroWhatsAppUrl;

  return (
    <div className="bg-stone-950 text-stone-100">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-stone-800/80 pt-14 pb-20 md:pt-20 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.06),transparent_50%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/70 border border-amber-500/35 text-amber-300 text-xs font-mono uppercase tracking-wider mb-6">
                <Globe2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>International Bespoke Tailoring • US, UK, Canada &amp; Australia</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-100 tracking-tight leading-[1.12]">
                Bespoke Western Tailoring, Crafted to Your Exact Measurements
              </h1>

              <p className="mt-6 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
                From Lahore&apos;s master atelier directly to your doorstep in the US, UK, Canada, and Australia. Precision tailoring for wool coats, structured blazers, and custom maxi dresses.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-sm sm:text-base tracking-wide shadow-lg shadow-amber-950/40 transition-colors cursor-pointer"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 hover:border-emerald-500/50 text-stone-100 text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {SITE_CONFIG.whatsapp.display}</span>
                </a>
              </div>

              <p className="mt-6 flex items-start sm:items-center gap-2 text-xs sm:text-sm text-stone-400">
                <CheckCircle2
                  className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0"
                  aria-hidden="true"
                />
                <span>
                  Trusted by international clients worldwide — including completed bespoke dispatches to Australia.
                </span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-950">
                  <LazyImage
                    src="/images/global-double-breasted-wool-coat.jpg"
                    alt="Bespoke double-breasted wool coat showing structured shoulders and clean lapel proportions"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 42vw"
                    quality={85}
                    skeletonVariant="portrait"
                    fallbackSrc="/images/global-double-breasted-wool-coat.jpg"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/15 to-transparent z-[2]"
                  />
                  <div className="absolute bottom-5 left-5 right-5 z-10 p-4 rounded-xl bg-stone-950/85 backdrop-blur-md border border-stone-700/80">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                      Master Atelier Standard
                    </p>
                    <p className="mt-1 text-sm font-serif font-semibold text-stone-100">
                      50/50 Milestone Process • Video Verified Before Dispatch
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Global Silhouettes (3-Card Grid) */}
      <section
        id="silhouettes"
        className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-stone-800/80"
      >
        <SectionHeading
          badge="Signature Global Silhouettes"
          title="Tailored Architecture for Every Wardrobe"
          subtitle="Each commission is drafted individually to your posture, frame height, and exact measurements — never pulled from factory templates."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SILHOUETTES.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 hover:border-amber-500/60 transition-colors duration-300 shadow-xl flex flex-col h-full"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-stone-950">
                <LazyImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={85}
                  skeletonVariant="portrait"
                  fallbackSrc={item.imageSrc}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/15 to-transparent z-[2]"
                />
                <p className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-stone-950/90 border border-stone-700/80 text-[11px] font-mono uppercase tracking-wider text-amber-300 backdrop-blur-md">
                  {item.subtitle}
                </p>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-stone-400">
                    {item.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => scrollToForm(item.garmentOption)}
                    className="w-full py-2.5 px-4 rounded-xl bg-stone-950 hover:bg-amber-500 text-amber-300 hover:text-neutral-950 border border-amber-500/40 hover:border-amber-500 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Quote for {item.garmentOption}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. How It Works (3-Step 50/50 Milestone Process) */}
      <section
        id="how-it-works"
        className="py-16 md:py-24 bg-stone-900/40 border-b border-stone-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="3-Step 50/50 Milestone Process"
            title="How International Ordering Works"
            subtitle="Structured milestones give you complete confidence from measurement check through pre-dispatch video verification."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {MILESTONE_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.stepNumber}
                  className="p-7 sm:p-8 rounded-2xl bg-stone-900 border border-stone-800 hover:border-amber-500/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-amber-950/70 border border-amber-500/35 flex items-center justify-center text-amber-300">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-widest text-amber-400 font-bold">
                        {step.label}
                      </p>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-stone-100 leading-snug">
                      {step.label} — {step.title}
                    </h3>

                    <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-stone-800 text-xs font-mono text-emerald-400 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{step.highlight}</span>
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Global Guarantee / Why Clients Choose Sartor */}
      <section
        id="guarantee"
        className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-stone-800/80"
      >
        <SectionHeading
          badge="Global Guarantee"
          title="Why Clients Choose Sartor"
          subtitle="Built to remove guesswork from long-distance bespoke tailoring."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {GUARANTEE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-7 rounded-2xl bg-stone-900 border border-stone-800 flex flex-col gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-950/60 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-serif font-bold text-stone-100 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Global Lead Capture Form (Supabase) */}
      <section
        id="quote-form"
        className="py-16 md:py-24 bg-gradient-to-b from-stone-950 via-stone-900/60 to-stone-950"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Start Your Commission"
            title="Request a Custom Global Quote"
            subtitle="Tell us what you would like tailored and where we are shipping. Our master atelier responds with fabric recommendations, timeline, and a transparent quote."
          />

          <div className="rounded-2xl bg-stone-900 border border-stone-800 p-6 sm:p-10 shadow-2xl">
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-6 space-y-5"
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-stone-100">
                    Quote Request Received
                  </h3>
                  <p className="mt-2 text-sm text-stone-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-stone-100">{submittedRecord.name}</strong>. We have logged your{' '}
                    <strong className="text-amber-300">{submittedRecord.garmentType}</strong> inquiry for dispatch to{' '}
                    <strong className="text-stone-100">{submittedRecord.country}</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={followUpWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors w-full sm:w-auto"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-700 text-stone-200 text-sm font-semibold transition-colors w-full sm:w-auto cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {errorMessage && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-sm flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="global-name"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="global-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="global-contact"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-2"
                    >
                      Email / WhatsApp Number *
                    </label>
                    <input
                      id="global-contact"
                      name="contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@example.com or +61 4..."
                      className="w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="global-country"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-2"
                    >
                      Country
                    </label>
                    <select
                      id="global-country"
                      name="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value as CountryOption)}
                      className="w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 px-4 py-3 text-sm text-stone-100 transition-colors"
                    >
                      {COUNTRIES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="global-garment-type"
                      className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-2"
                    >
                      Garment Type
                    </label>
                    <select
                      id="global-garment-type"
                      name="garmentType"
                      value={garmentType}
                      onChange={(e) => setGarmentType(e.target.value as GarmentOption)}
                      className="w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 px-4 py-3 text-sm text-stone-100 transition-colors"
                    >
                      {GARMENT_TYPES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="global-notes"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-300 mb-2"
                  >
                    Notes / Reference Link
                  </label>
                  <textarea
                    id="global-notes"
                    name="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred fabric color, target event date, height/fit preferences, or a link to your reference photos."
                    className="w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/60 text-neutral-950 font-semibold text-base tracking-wide shadow-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <span>Get My Custom Quote</span>
                  )}
                </button>

                <p className="text-center text-xs text-stone-400">
                  Prefer direct chat? Message our atelier on{' '}
                  <a
                    href={heroWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 underline font-semibold"
                  >
                    WhatsApp ({SITE_CONFIG.whatsapp.display})
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GlobalTailoringLandingPage;
