import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from '../../../lib/mdx';
import { WhatsAppButton } from '../../../components/WhatsAppButton';
import { MeasurementLeadMagnet } from '../../../components/MeasurementLeadMagnet';
import { BlogConversionBlock } from '../../../components/BlogConversionBlock';
import { ArticleScrollProgress } from '../../../components/ArticleScrollProgress';
import { RelatedArticlesSection } from '../../../components/RelatedArticlesSection';
import { ArticleHeroImageViewer } from '../../../components/ArticleHeroImageViewer';
import { BlogCommentsSection } from '../../../components/BlogCommentsSection';
import { SaveForLaterButton } from '../../../components/SaveForLaterButton';
import type { BlogPostData } from '../../../src/data/blogPosts';
import { splitMarkdownAtMidpoint } from '../../../src/seo/blogConversionConfig';
import {
  DEFAULT_BRIDAL_FALLBACK_IMAGE,
  sanitizeImageSrc,
  toCanonicalSartorImageUrl,
} from '../../../src/utils/imagePlaceholder';

interface PageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

/**
 * Ensure static pre-rendering at build time for instant Edge CDN cache hits (TTFB < 50ms)
 */
export const dynamic = 'force-static';
export const dynamicParams = true;
export const revalidate = 86400; // 24 hours ISR

/**
 * Pre-generate static routes for all available MDX blog posts
 */
export async function generateStaticParams() {
  return await getAllPostSlugs();
}

/**
 * Dynamic SEO metadata generator for Next.js App Router
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await Promise.resolve(params);
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | SARTOR Atelier',
      description: 'The requested journal entry could not be located.',
    };
  }

  const { title, metaTitle, description, excerpt, date, author, coverImage, tags } = post.frontmatter;
  const effectiveTitle = (metaTitle || title).trim();
  const safeMetaTitle = effectiveTitle.length <= 60 ? effectiveTitle : `${effectiveTitle.slice(0, 57).trimEnd()}...`;
  const effectiveDescription = (description || excerpt || title).trim();
  const safeDescription = effectiveDescription.length <= 160 ? effectiveDescription : `${effectiveDescription.slice(0, 157).trimEnd()}...`;
  const canonicalUrl = `https://sartor.pk/blog/${slug}`;
  const canonicalCoverImage = toCanonicalSartorImageUrl(
    coverImage,
    'https://sartor.pk',
    DEFAULT_BRIDAL_FALLBACK_IMAGE
  );

  return {
    title: safeMetaTitle,
    description: safeDescription,
    authors: [{ name: author }],
    keywords: tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: safeMetaTitle,
      description: safeDescription,
      type: 'article',
      url: canonicalUrl,
      publishedTime: date,
      authors: [author],
      tags: tags,
      images: [
        {
          url: canonicalCoverImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: safeMetaTitle,
      description: safeDescription,
      images: [canonicalCoverImage],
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
}

/**
 * Custom MDX Component mapping
 */
const mdxComponents = {
  // Downgrade any accidental in-body H1 so page maintains a single semantic H1 in the article header
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 {...props} className="mt-10 mb-4 font-serif text-2xl sm:text-3xl font-bold text-stone-100" />
  ),
  // Enhanced responsive images with inspection viewer, path sanitization & error boundary fallback
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    if (typeof props.src !== 'string' || !props.src.trim()) return null;
    const safeSrc = sanitizeImageSrc(props.src, DEFAULT_BRIDAL_FALLBACK_IMAGE);
    return (
      <ArticleHeroImageViewer
        src={safeSrc}
        fallbackSrc={DEFAULT_BRIDAL_FALLBACK_IMAGE}
        alt={props.alt || 'Sartor Atelier Visual Proof'}
        title={props.alt || 'Sartor Couture Design Inspiration'}
        className="my-8"
      />
    );
  },
  // Blockquotes with atelier styling
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLElement>) => (
    <div className="my-8 rounded-2xl border border-stone-800/80 border-l-4 border-l-amber-600 bg-stone-900/90 p-5 sm:p-7 shadow-lg shadow-stone-950/10">
      <blockquote
        {...props}
        className="font-sans not-italic text-stone-200 text-base leading-relaxed [&>p]:my-2 [&>p]:text-stone-200 [&>h3]:text-amber-700 dark:[&>h3]:text-amber-400 [&>h3]:font-serif [&>h3]:font-bold [&>h3]:text-lg [&>strong]:text-stone-100 dark:[&>strong]:text-amber-300"
      />
    </div>
  ),
  // Tables formatted for responsive reading
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-stone-800 bg-stone-900/40">
      <table {...props} className="w-full text-left text-sm text-stone-300" />
    </div>
  ),
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await Promise.resolve(params);
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { title, excerpt, date, author, coverImage, tags, category, readingTime, faqs } =
    post.frontmatter;
  const safeCoverImage = coverImage
    ? sanitizeImageSrc(coverImage, DEFAULT_BRIDAL_FALLBACK_IMAGE)
    : undefined;

  const rawRelatedPosts = await getRelatedPosts(slug, 3);
  const relatedArticles: BlogPostData[] = rawRelatedPosts.map((p) => ({
    slug: p.slug,
    title: p.frontmatter.title,
    excerpt: p.frontmatter.excerpt,
    date: p.frontmatter.date,
    author: p.frontmatter.author,
    tags: p.frontmatter.tags || [],
    coverImage: sanitizeImageSrc(p.frontmatter.coverImage, DEFAULT_BRIDAL_FALLBACK_IMAGE),
    category: p.frontmatter.category || 'Atelier Masterclass',
    readingTime: p.frontmatter.readingTime || '10 min read',
    content: p.content,
  }));

  const canonicalUrl = `https://sartor.pk/blog/${slug}`;
  const articleImageUrl = toCanonicalSartorImageUrl(
    coverImage,
    'https://sartor.pk',
    DEFAULT_BRIDAL_FALLBACK_IMAGE
  );
  const effectiveDescription = (post.frontmatter.description || excerpt || title).trim();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: effectiveDescription,
    keywords: tags?.join(', '),
    inLanguage: 'en',
    image: {
      '@type': 'ImageObject',
      url: articleImageUrl,
      width: 1200,
      height: 675,
    },
    author: {
      '@type': 'Person',
      name: author || 'Abdul Ghaffar, Master Tailor',
      jobTitle: 'Master Tailor & Cutting Master',
      worksFor: {
        '@type': 'ClothingStore',
        '@id': 'https://sartor.pk/#localbusiness',
        name: 'SARTOR Bespoke Atelier Lahore',
        url: 'https://sartor.pk',
      },
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://sartor.pk/#organization',
      name: 'SARTOR Bespoke Atelier',
      url: 'https://sartor.pk',
      logo: {
        '@type': 'ImageObject',
        url: 'https://sartor.pk/logo.webp',
      },
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://sartor.pk/blog',
      name: 'SARTOR Atelier Journal & Masterclasses',
    },
    datePublished: date,
    dateModified: date || '2026-11-16',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://sartor.pk/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Journal',
        item: 'https://sartor.pk/blog',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema = faqs && faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <article className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500/30 selection:text-amber-200">
      {/* Dynamic Scroll Progress Indicator & Reading Status Tracker */}
      <ArticleScrollProgress readingTime={readingTime} title={title} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {/* Sticky Reader Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-stone-800/80 bg-stone-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-stone-400 transition-colors hover:text-amber-300"
            >
              <span>←</span>
              <span>All Articles</span>
            </Link>
            <span className="hidden text-stone-700 sm:inline">|</span>
            <Link
              href="/"
              className="hidden font-serif text-sm font-bold tracking-widest text-amber-400 sm:inline"
            >
              SARTOR
            </Link>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              href="/custom-bridal"
              className="hidden text-xs font-medium text-stone-300 transition-colors hover:text-amber-300 md:inline-block"
            >
              Custom Bridal
            </Link>
            <SaveForLaterButton
              slug={slug}
              title={title}
              variant="compact"
            />
            <WhatsAppButton
              sourceLocation={`article_header_${slug}`}
              message={`Hi Sartor, I am reading "${title}" and would like to ask a tailoring question.`}
              variant="outline"
              className="!py-1.5 !px-3.5 !text-xs"
            >
              Consult Atelier
            </WhatsAppButton>
          </div>
        </div>
      </header>

      {/* Article Header Banner */}
      <section className="relative border-b border-stone-800/80 bg-gradient-to-b from-stone-900/60 to-stone-950 pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Category & Date Meta */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-400">
            {category && (
              <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-amber-300 uppercase tracking-wider font-semibold">
                {category}
              </span>
            )}
            <span>•</span>
            <time dateTime={date}>
              {new Date(date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            {readingTime && (
              <>
                <span>•</span>
                <span>{readingTime}</span>
              </>
            )}
            <span>•</span>
            <span className="text-stone-300">{author}</span>
          </div>

          {/* Article Title */}
          <h1 className="mt-4 font-serif text-2xl font-bold tracking-tight text-stone-50 sm:text-4xl lg:text-5xl leading-tight sm:leading-tight">
            {title}
          </h1>

          {/* Lead Excerpt */}
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-stone-300 font-light">
            {excerpt}
          </p>

          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-stone-900 border border-stone-800 px-3 py-1 text-xs text-stone-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Cover Image (Hero - with Interactive Fullscreen Viewer, Error Boundary & Fallback) */}
      {safeCoverImage && (
        <div className="mx-auto max-w-4xl px-4 -mt-6 sm:-mt-8 sm:px-6">
          <ArticleHeroImageViewer
            src={safeCoverImage}
            fallbackSrc={DEFAULT_BRIDAL_FALLBACK_IMAGE}
            alt={title}
            title={title}
            slug={slug}
            category={category}
            readingTime={readingTime}
            author={author}
          />
        </div>
      )}

      {/* MDX Body Content */}
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {(() => {
          const cleanedMdx = post.content.replace(/^\s*#\s+[^\n]+\r?\n+/, '');
          const { before: mdxBeforeMid, after: mdxAfterMid } = splitMarkdownAtMidpoint(cleanedMdx);
          const proseClass =
            'prose prose-lg prose-invert prose-amber max-w-none prose-headings:font-serif prose-headings:font-normal prose-headings:text-stone-100 prose-p:text-stone-300 prose-p:leading-relaxed prose-li:text-stone-300 prose-strong:text-amber-200 prose-a:text-amber-400 prose-a:underline hover:prose-a:text-amber-300 prose-hr:border-stone-800';

          return (
            <>
              <div className={proseClass}>
                <MDXRemote
                  source={mdxBeforeMid}
                  options={{
                    mdxOptions: {
                      rehypePlugins: [rehypeHighlight, rehypeSlug],
                    },
                  }}
                  components={mdxComponents}
                />
              </div>

              {mdxAfterMid && (
                <BlogConversionBlock
                  slug={slug}
                  title={title}
                  category={category}
                  tags={tags}
                  variant="mid"
                />
              )}

              {mdxAfterMid && (
                <div className={proseClass}>
                  <MDXRemote
                    source={mdxAfterMid}
                    options={{
                      mdxOptions: {
                        rehypePlugins: [rehypeHighlight, rehypeSlug],
                      },
                    }}
                    components={mdxComponents}
                  />
                </div>
              )}
            </>
          );
        })()}

        {/* Topic-Aware Bottom Conversion Block (WhatsApp + Measurement Flow + Upcoming Sartor App) */}
        <BlogConversionBlock
          slug={slug}
          title={title}
          category={category}
          tags={tags}
          variant="bottom"
        />

        {/* Digital Measurement Profile Lead Magnet Banner */}
        <div className="mt-12">
          <MeasurementLeadMagnet sourceContext="blog" />
        </div>

        {/* Interactive Blog Comments with Atelier Moderation */}
        <BlogCommentsSection slug={slug} title={title} />

        {/* Related Articles Section (Suggested 3 articles based on shared category and tags) */}
        <RelatedArticlesSection
          articles={relatedArticles}
          currentCategory={category}
        />

        {/* Back Link */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>← Back to all Atelier Journal entries</span>
          </Link>
        </div>
      </main>
    </article>
  );
}
