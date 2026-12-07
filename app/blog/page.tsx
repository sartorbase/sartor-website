import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllPosts } from '../../lib/mdx';
import { WhatsAppButton } from '../../components/WhatsAppButton';
import { BlogSearchGrid } from '../../components/BlogSearchGrid';
import { SavedArticlesSection } from '../../components/SavedArticlesSection';
import type { BlogPostData } from '../../src/data/blogPosts';

export const metadata: Metadata = {
  title: "Atelier Journal & Couture Masterclasses | SARTOR",
  description: "Explore 87 bespoke tailoring masterclasses by Master Tailor Abdul Ghaffar on bridal lehengas, zardozi, sherwanis & remote video fittings.",
  alternates: {
    canonical: "https://sartor.pk/blog",
  },
  openGraph: {
    title: "Atelier Journal & Couture Masterclasses | SARTOR",
    description: "Explore 87 bespoke tailoring masterclasses by Master Tailor Abdul Ghaffar on bridal lehengas, zardozi, sherwanis & remote video fittings.",
    type: "website",
    url: "https://sartor.pk/blog",
    images: [
      {
        url: "https://sartor.pk/images/silk-organza-walima-gown-editorial-drape-uk-usa-guide.jpg",
        width: 1200,
        height: 630,
        alt: "Sartor Atelier Journal & Tailoring Guides",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  const normalizedPosts: BlogPostData[] = posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    excerpt: post.frontmatter.excerpt,
    date: post.frontmatter.date,
    author: post.frontmatter.author,
    tags: post.frontmatter.tags || [],
    coverImage: post.frontmatter.coverImage,
    coverImageAlt: post.frontmatter.coverImageAlt || post.frontmatter.title,
    category: post.frontmatter.category || 'Atelier Masterclass',
    readingTime: post.frontmatter.readingTime || '8 min read',
    content: post.content,
  }));

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-stone-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-widest text-amber-400 transition-colors group-hover:text-amber-300">
              SARTOR
            </span>
            <span className="hidden text-xs uppercase tracking-widest text-stone-400 sm:inline-block">
              | Atelier Journal
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className="text-stone-300 transition-colors hover:text-amber-300"
            >
              Atelier Home
            </Link>
            <Link
              href="/custom-bridal"
              className="hidden text-stone-300 transition-colors hover:text-amber-300 sm:inline-block"
            >
              Custom Bridal ($2k+)
            </Link>
            <WhatsAppButton
              sourceLocation="blog_header_consultation"
              message="Hi Sartor, I am browsing your Atelier Journal and would like a tailoring consultation."
              variant="outline"
              className="!py-1.5 !px-3.5 !text-xs"
            >
              Ask Atelier
            </WhatsAppButton>
          </nav>
        </div>
      </header>

      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-stone-800 bg-gradient-to-b from-stone-900/60 to-stone-950 py-16 sm:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-60" />
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
            <span>✨</span> Knowledge & Couture Masterclasses
          </div>
          <h1 className="mt-5 font-serif text-3xl font-medium tracking-tight text-stone-50 sm:text-5xl lg:text-6xl">
            The Sartor Atelier Journal
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-stone-300 sm:text-lg">
            Essential guides for discerning brides and fashion lovers. Explore artisan zardozi techniques, overseas measurement blueprints, and insider advice from Lahore’s master ustads.
          </p>
        </div>
      </section>

      {/* Interactive Blog Search & Posts Grid */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SavedArticlesSection posts={normalizedPosts} nativeNavigation />
        <BlogSearchGrid posts={normalizedPosts} />

        {/* Global Conversion CTA Banner */}
        <section className="mt-20 overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-stone-900 via-stone-900/95 to-amber-950/30 p-8 sm:p-12 text-center shadow-2xl">
          <span className="inline-block text-2xl mb-2">🧵</span>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-stone-100 sm:text-3xl">
            Have a Specific Design or Sizing Question?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-stone-300 leading-relaxed">
            Our Lahore master tailors and bridal consultants provide complimentary fabric consultations, yardage estimates, and live video measurements for clients worldwide.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <WhatsAppButton
              sourceLocation="blog_archive_bottom_cta"
              message="Hi Sartor, I was reading your Atelier Journal and would like to speak with a master tailor about an upcoming outfit."
              variant="primary"
              className="!py-3.5 !px-8 text-sm"
            >
              Chat With Master Tailor on WhatsApp
            </WhatsAppButton>
            <Link
              href="/custom-bridal"
              className="rounded-xl border border-stone-700 bg-stone-800/60 px-6 py-3.5 text-sm font-semibold text-stone-200 transition-colors hover:border-amber-400 hover:text-amber-300"
            >
              Explore Bespoke Bridal Service
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
