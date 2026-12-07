import { SITE_CONFIG } from '../config/site';

export type BlogConversionTopic =
  | 'pricing'
  | 'embroidery'
  | 'construction'
  | 'choosing-tailor'
  | 'couture';

export interface BlogConversionInput {
  slug: string;
  title: string;
  category?: string;
  tags?: string[];
}

export interface BlogConversionCopy {
  topic: BlogConversionTopic;
  badge: string;
  midHeadline: string;
  midBody: string;
  bottomEyebrow: string;
  bottomHeadline: string;
  bottomBody: string;
  sartorAppNote: string;
  whatsappLabel: string;
  whatsappMessage: string;
  measurementLabel: string;
  defaultInterest: string;
}

const VALID_INTERESTS = {
  bridal: 'Bridal Lehenga & Couture',
  kalidar: '16-Kali Kalidar & Anarkali',
  saree: 'Saree Blouse & Fall Drapery',
  unstitched: 'Unstitched Designer Suit Intake',
  wardrobe: 'Full Wardrobe Size Profile',
} as const;

export function classifyBlogConversionTopic(post: BlogConversionInput): BlogConversionTopic {
  const primary = `${post.slug} ${post.title} ${post.category || ''}`.toLowerCase();
  const full = `${primary} ${(post.tags || []).join(' ')}`.toLowerCase();

  if (/price|pricing|cost|budget|markup|tariff|customs|rates/.test(primary)) {
    return 'pricing';
  }

  if (
    /choose-a-good-tailor|high-authority|find-.*tailor|welcome-to-sartor|online-tailoring|unstitched|ship-unstitched|overseas-bridal-dispatch|digital-measurements|flawless-fit/.test(
      primary
    )
  ) {
    return 'choosing-tailor';
  }

  if (
    /kali|kalidar|flare|cancan|can-can|waistband|farshi|sharara|gharara|peshwas|angrakha|choli|boning|scye|sleeve|drape|silhouette|saree/.test(
      primary
    )
  ) {
    return 'construction';
  }

  if (
    /zardozi|dabka|kora|naqshi|marori|resham|aari|french-knot|gota|sheesha|mirror-work|embroidery|adda/.test(
      primary
    )
  ) {
    return 'embroidery';
  }

  if (/price|pricing|cost|budget|markup|rates/.test(full)) return 'pricing';
  if (/zardozi|dabka|kora|naqshi|marori|embroidery/.test(full)) return 'embroidery';

  return 'couture';
}

export function getBlogConversionCopy(post: BlogConversionInput): BlogConversionCopy {
  const topic = classifyBlogConversionTopic(post);

  switch (topic) {
    case 'pricing':
      return {
        topic,
        badge: 'Transparent Atelier Pricing',
        midHeadline: 'Want an Itemized Lahore Atelier Quote Without Boutique Markups?',
        midBody:
          'Share your target budget or inspiration on WhatsApp (+92 332 0500904) for a transparent fabric, adda-hour, and DHL estimate—or lock in your free 28-point measurement profile first.',
        bottomEyebrow: 'Direct Atelier Quote & Saved Sizing',
        bottomHeadline: 'Price Your Custom Bridal or Formal Commission Directly',
        bottomBody:
          'Bypass Western showroom markups with itemized SARTOR Lahore estimates, 10/30/30/30 milestone approvals, and 2.5-inch internal seam reserves—starting with a quick WhatsApp chat or saved measurement card.',
        sartorAppNote:
          'Every profile also carries into the upcoming Sartor app (app.sartor.pk), our platform connecting clients with vetted tailors for structured milestone orders and permanently saved measurements.',
        whatsappLabel: 'Get Atelier Quote on WhatsApp',
        whatsappMessage: `Assalam-o-Alaikum SARTOR Atelier, I read "${post.title}" and would like an itemized custom pricing and timeline estimate.`,
        measurementLabel: 'Save 28-Pt Fit Profile',
        defaultInterest: VALID_INTERESTS.bridal,
      };

    case 'embroidery':
      return {
        topic,
        badge: 'Handwork & Adda Verification',
        midHeadline: 'Planning Zardozi, Dabka, or Resham? Verify Swatches Before Cutting',
        midBody:
          'Consult Master Tailor Abdul Ghaffar on WhatsApp (+92 332 0500904) on balancing wire weight, pure Katan silk GSM, and 4K adda swatches—or save your measurements ahead of your fitting.',
        bottomEyebrow: 'Bespoke Adda Embroidery & Sizing',
        bottomHeadline: 'Commission Verified Handwork with Live 4K Adda Previews',
        bottomBody:
          'Share your reference photos on WhatsApp (+92 332 0500904) to review alloy tones, motif clearances, and timelines with our Lahore atelier, or record your 28-point measurement profile now.',
        sartorAppNote:
          'Your saved profile connects seamlessly with the upcoming Sartor app (app.sartor.pk), built to link clients with vetted master tailors for structured orders and stored measurements.',
        whatsappLabel: 'Consult on Handwork (WhatsApp)',
        whatsappMessage: `Assalam-o-Alaikum SARTOR Atelier, I read "${post.title}" and would like guidance on custom hand embroidery, swatch previews, and tailoring.`,
        measurementLabel: 'Save 28-Pt Fit Profile',
        defaultInterest: VALID_INTERESTS.bridal,
      };

    case 'construction': {
      const isSaree = /saree|blouse/i.test(`${post.slug} ${post.title}`);
      const isKalidar = /kali|kalidar|peshwas/i.test(`${post.slug} ${post.title}`);
      return {
        topic,
        badge: 'Pattern & Flare Architecture',
        midHeadline: 'Get Your Kali Ratio, Seam Allowances & Drop Calibrated Before Cutting',
        midBody:
          'Check yardage, true-grain alignment, and waistband suspension directly with Master Tailor Abdul Ghaffar on WhatsApp (+92 332 0500904), or save your anatomical measurements in seconds.',
        bottomEyebrow: 'Architectural Drafting & Saved Measurements',
        bottomHeadline: 'Lock Exact Heel Drop, Waistband Support & 2.5-Inch Margins',
        bottomBody:
          'Message our cutting room on WhatsApp (+92 332 0500904) to plan panel counts and linings, or complete your 28-point measurement flow so our pattern masters draft cleanly to your posture.',
        sartorAppNote:
          'We are also launching the Sartor app (app.sartor.pk)—an upcoming platform connecting clients with vetted tailors for structured milestone orders and saved biometric measurements.',
        whatsappLabel: 'Discuss Fit & Pattern on WhatsApp',
        whatsappMessage: `Assalam-o-Alaikum Master Tailor Abdul Ghaffar, I read "${post.title}" and would like to discuss panel construction, yardage, and custom sizing.`,
        measurementLabel: 'Save 28-Pt Fit Profile',
        defaultInterest: isSaree
          ? VALID_INTERESTS.saree
          : isKalidar
            ? VALID_INTERESTS.kalidar
            : VALID_INTERESTS.bridal,
      };
    }

    case 'choosing-tailor': {
      const isUnstitched = /unstitched|ship-unstitched|dispatch/i.test(`${post.slug} ${post.title}`);
      return {
        topic,
        badge: 'Vetted Master Tailoring',
        midHeadline: 'Ready to Stitch Without Guesswork or Trimmed Seams?',
        midBody:
          'Message SARTOR Lahore on WhatsApp (+92 332 0500904) for doorstep pickup or overseas suit intake with 1.5–2.0" seam margins—or save your 28-point measurement profile before ordering.',
        bottomEyebrow: 'Structured Orders & Vetted Craft',
        bottomHeadline: 'Book Vetted Bespoke Tailoring—In Lahore or From Abroad',
        bottomBody:
          'Send your fabric photos or sample details on WhatsApp (+92 332 0500904) to work directly with Master Tailor Abdul Ghaffar, or start your digital measurement card so you never have to re-measure.',
        sartorAppNote:
          'Looking ahead, the upcoming Sartor app (app.sartor.pk) brings this entire workflow online—connecting clients with vetted tailors for structured orders, clear timelines, and saved measurements.',
        whatsappLabel: 'Book Tailoring on WhatsApp',
        whatsappMessage: `Assalam-o-Alaikum SARTOR Atelier, I read "${post.title}" and would like to book vetted bespoke tailoring with saved seam allowances.`,
        measurementLabel: 'Create Measurement Profile',
        defaultInterest: isUnstitched ? VALID_INTERESTS.unstitched : VALID_INTERESTS.wardrobe,
      };
    }

    default:
      return {
        topic,
        badge: 'Bespoke Couture Next Step',
        midHeadline: 'Turn This Guide Into Your Custom Bridal or Formal Fit',
        midBody:
          'Connect with Master Tailor Abdul Ghaffar on WhatsApp (+92 332 0500904) for fabric, timeline, and fit advice—or complete our quick measurement flow to store your 28-point sizing.',
        bottomEyebrow: 'Custom Inquiry & Upcoming Sartor Platform',
        bottomHeadline: 'Start Your Custom Order or Save Your Measurement Profile',
        bottomBody:
          'Reach SARTOR Lahore directly on WhatsApp (+92 332 0500904) for bridal lehengas, formals, and overseas DHL delivery, or submit your sizing details via our free measurement flow.',
        sartorAppNote:
          'Your sizing profile also prepares you for the upcoming Sartor app (app.sartor.pk), our platform connecting clients with vetted tailors for structured orders and saved measurements.',
        whatsappLabel: 'Inquire on WhatsApp',
        whatsappMessage: `Assalam-o-Alaikum SARTOR Atelier, I read "${post.title}" and would like to inquire about custom bridal or bespoke tailoring.`,
        measurementLabel: 'Save 28-Pt Measurements',
        defaultInterest: VALID_INTERESTS.bridal,
      };
  }
}

const SKIP_HEADING_RE =
  /^##\s+(?:(?:\d+[\.\)]\s*)?(?:Frequently Asked Questions|About the Author|Customer Preparation Checklist|Overseas Customer Preparation Checklist|Continue Reading|Ready to Get Started|Log Your Measurements))/i;

/**
 * Safely splits markdown into two halves at a natural thematic break or H2 heading
 * around ~40-65% of the article body without interrupting code/ASCII fences.
 */
export function splitMarkdownAtMidpoint(markdown: string): {
  before: string;
  after: string | null;
} {
  const normalized = markdown.replace(/\r\n/g, '\n');
  if (normalized.length < 2200) {
    return { before: normalized, after: null };
  }

  const lines = normalized.split('\n');
  const totalLen = normalized.length;
  const target = totalLen * 0.48;
  let offset = 0;
  let inCodeFence = false;

  const candidates: { beforeEnd: number; afterStart: number; score: number }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
    }

    if (!inCodeFence && i > 8 && offset >= totalLen * 0.34 && offset <= totalLen * 0.68) {
      const isH2 = /^##\s+/.test(trimmed) && !SKIP_HEADING_RE.test(trimmed);
      const nextLine = lines[i + 1]?.trim() || '';
      const nextNonEmptyOffset =
        nextLine === '' && lines[i + 2] !== undefined
          ? line.length + 1 + (lines[i + 1]?.length || 0) + 1
          : line.length + 1;
      const headingAfterHr =
        nextLine !== '' ? nextLine : lines[i + 2]?.trim() || '';
      const isHrBeforeH2 =
        trimmed === '---' &&
        /^##\s+/.test(headingAfterHr) &&
        !SKIP_HEADING_RE.test(headingAfterHr);

      if (isHrBeforeH2 || isH2) {
        const beforeEnd = offset;
        const afterStart = isHrBeforeH2 ? offset + nextNonEmptyOffset : offset;
        const afterLen = totalLen - afterStart;
        if (beforeEnd >= 900 && afterLen >= 900) {
          const dist = Math.abs(offset - target) - (isHrBeforeH2 ? 250 : 0);
          candidates.push({ beforeEnd, afterStart, score: dist });
        }
      }
    }

    offset += line.length + 1;
  }

  if (candidates.length === 0) {
    return { before: normalized, after: null };
  }

  candidates.sort((a, b) => a.score - b.score);
  const best = candidates[0];
  const before = normalized.slice(0, best.beforeEnd).trimEnd();
  const after = normalized.slice(best.afterStart).trimStart();

  if (!before || !after) {
    return { before: normalized, after: null };
  }

  return { before, after };
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates zero-CLS static SSR HTML matching BlogConversionBlock for Express pre-rendering.
 */
export function renderSsrBlogConversionHtml(
  post: BlogConversionInput,
  variant: 'mid' | 'bottom'
): string {
  const copy = getBlogConversionCopy(post);
  const waUrl = SITE_CONFIG.whatsapp.getLink(copy.whatsappMessage, `blog_${variant}_${post.slug}`);
  const headline = variant === 'mid' ? copy.midHeadline : copy.bottomHeadline;
  const body = variant === 'mid' ? copy.midBody : copy.bottomBody;
  const eyebrow = variant === 'mid' ? copy.badge : copy.bottomEyebrow;

  return `
    <aside aria-label="${escapeHtmlAttr(eyebrow)}" class="${
      variant === 'mid'
        ? 'my-10 rounded-2xl border border-stone-800 border-l-4 border-l-amber-500 bg-stone-900/80 p-5 sm:p-6 text-stone-100'
        : 'mt-12 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-stone-900 via-stone-900/95 to-amber-950/30 p-6 sm:p-8 text-stone-100 shadow-xl'
    }">
      <p class="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold mb-2">${escapeHtmlAttr(eyebrow)} &bull; Sartor App (Upcoming)</p>
      <h3 class="font-serif font-bold text-stone-100 ${variant === 'mid' ? 'text-xl' : 'text-2xl sm:text-3xl'} mb-2">${escapeHtmlAttr(headline)}</h3>
      <p class="text-sm text-stone-300 leading-relaxed mb-3">${escapeHtmlAttr(body)}</p>
      <p class="text-xs text-stone-400 leading-relaxed mb-5">${escapeHtmlAttr(copy.sartorAppNote)}</p>
      <div class="flex flex-col sm:flex-row gap-3">
        <a href="${escapeHtmlAttr(waUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm">${escapeHtmlAttr(copy.whatsappLabel)} (${SITE_CONFIG.whatsapp.display})</a>
        <a href="#digital-measurement-profile" class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-amber-500/40 bg-stone-950 text-amber-300 font-semibold text-sm">${escapeHtmlAttr(copy.measurementLabel)}</a>
      </div>
    </aside>
  `;
}
