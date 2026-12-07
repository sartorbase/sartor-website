'use client';

import React, { Suspense, lazy, useState } from 'react';
import {
  MessageSquare,
  Ruler,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SITE_CONFIG } from '../src/config/site';
import { getBlogConversionCopy } from '../src/seo/blogConversionConfig';

const LazyMeasurementModal = lazy(() => import('./MeasurementModal'));

export interface BlogConversionBlockProps {
  slug: string;
  title: string;
  category?: string;
  tags?: string[];
  variant?: 'mid' | 'bottom';
  className?: string;
}

export const BlogConversionBlock: React.FC<BlogConversionBlockProps> = ({
  slug,
  title,
  category,
  tags,
  variant = 'bottom',
  className = '',
}) => {
  const [modalOpen, setModalOpen] = useState(false);

  const copy = getBlogConversionCopy({ slug, title, category, tags });
  const sourceTag = `blog_${variant}_${slug}`;
  const whatsappUrl = SITE_CONFIG.whatsapp.getLink(copy.whatsappMessage, sourceTag);

  if (variant === 'mid') {
    return (
      <>
        <aside
          aria-label={copy.badge}
          className={`not-prose my-9 rounded-2xl border border-stone-800 border-l-4 border-l-amber-500 bg-stone-900/75 p-5 sm:p-6 shadow-lg ${className}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{copy.badge}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-400">
              <Smartphone className="w-3 h-3 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Upcoming Sartor App</span>
            </span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-100 leading-snug">
            {copy.midHeadline}
          </h3>

          <p className="mt-2 text-sm text-stone-300 leading-relaxed">
            {copy.midBody}
          </p>

          <p className="mt-2 text-xs text-stone-400 leading-relaxed">
            {copy.sartorAppNote}
          </p>

          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.whatsappLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.measurementLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </aside>

        {modalOpen && (
          <Suspense fallback={null}>
            <LazyMeasurementModal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              source={sourceTag}
              defaultInterest={copy.defaultInterest}
            />
          </Suspense>
        )}
      </>
    );
  }

  return (
    <>
      <aside
        aria-label={copy.bottomEyebrow}
        className={`not-prose mt-12 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/30 via-stone-900 to-stone-950 p-6 sm:p-8 shadow-2xl ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.bottomEyebrow}</span>
          </span>
          <a
            href={SITE_CONFIG.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono text-amber-300/90 hover:text-amber-200 underline underline-offset-4"
          >
            Early Access: app.sartor.pk
          </a>
        </div>

        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100 leading-tight">
          {copy.bottomHeadline}
        </h3>

        <p className="mt-2.5 text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
          {copy.bottomBody}
        </p>

        <p className="mt-2.5 text-xs sm:text-sm text-stone-400 leading-relaxed max-w-2xl">
          {copy.sartorAppNote}
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-y border-stone-800/80 py-3.5 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>WhatsApp Direct ({SITE_CONFIG.whatsapp.display})</span>
          </div>
          <div className="flex items-center gap-2">
            <Ruler className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Saved 28-Point Measurements</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Upcoming Sartor Tailor Platform</span>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-950/50 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>{copy.whatsappLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 font-semibold text-sm transition-colors cursor-pointer"
          >
            <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.measurementLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </aside>

      {modalOpen && (
        <Suspense fallback={null}>
          <LazyMeasurementModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            source={sourceTag}
            defaultInterest={copy.defaultInterest}
          />
        </Suspense>
      )}
    </>
  );
};

export default BlogConversionBlock;
