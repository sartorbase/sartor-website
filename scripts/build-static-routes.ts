import fs from 'fs';
import path from 'path';
import { BLOG_POSTS } from '../src/data/blogPosts';
import { injectSeoIntoHtml, generateSitemapXml, generateRssFeedXml } from '../src/server/seoRenderer';

async function buildStaticRoutes() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    console.warn('dist/index.html not found, skipping static routes pre-rendering');
    return;
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

  // Pre-render /blog
  const blogDir = path.join(distDir, 'blog');
  fs.mkdirSync(blogDir, { recursive: true });
  const blogSeo = injectSeoIntoHtml(baseHtml, '/blog');
  fs.writeFileSync(path.join(blogDir, 'index.html'), blogSeo.html);
  fs.writeFileSync(path.join(distDir, 'blog.html'), blogSeo.html);
  console.log('Pre-rendered /blog/index.html & /blog.html');

  // Pre-render /services
  const servicesDir = path.join(distDir, 'services');
  fs.mkdirSync(servicesDir, { recursive: true });
  const servicesSeo = injectSeoIntoHtml(baseHtml, '/services');
  fs.writeFileSync(path.join(servicesDir, 'index.html'), servicesSeo.html);
  fs.writeFileSync(path.join(distDir, 'services.html'), servicesSeo.html);
  console.log('Pre-rendered /services/index.html & /services.html');

  // Pre-render /custom-bridal
  const bridalDir = path.join(distDir, 'custom-bridal');
  fs.mkdirSync(bridalDir, { recursive: true });
  const bridalSeo = injectSeoIntoHtml(baseHtml, '/custom-bridal');
  fs.writeFileSync(path.join(bridalDir, 'index.html'), bridalSeo.html);
  fs.writeFileSync(path.join(distDir, 'custom-bridal.html'), bridalSeo.html);
  console.log('Pre-rendered /custom-bridal/index.html & /custom-bridal.html');

  // Pre-render /global-tailoring
  const globalDir = path.join(distDir, 'global-tailoring');
  fs.mkdirSync(globalDir, { recursive: true });
  const globalSeo = injectSeoIntoHtml(baseHtml, '/global-tailoring');
  fs.writeFileSync(path.join(globalDir, 'index.html'), globalSeo.html);
  fs.writeFileSync(path.join(distDir, 'global-tailoring.html'), globalSeo.html);
  console.log('Pre-rendered /global-tailoring/index.html & /global-tailoring.html');

  // Pre-render each blog post
  for (const post of BLOG_POSTS) {
    const postDir = path.join(blogDir, post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    const postSeo = injectSeoIntoHtml(baseHtml, `/blog/${post.slug}`);
    fs.writeFileSync(path.join(postDir, 'index.html'), postSeo.html);
    fs.writeFileSync(path.join(blogDir, `${post.slug}.html`), postSeo.html);
  }
  console.log(`Pre-rendered ${BLOG_POSTS.length} /blog/<slug> static routes`);

  // Generate sitemap.xml in dist/ and synchronize public/sitemap.xml
  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml);
  const publicDir = path.resolve(process.cwd(), 'public');
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
  }
  console.log('Generated dist/sitemap.xml & synchronized public/sitemap.xml');

  // Generate rss.xml and feed.xml in dist/ on canonical apex domain
  const staticFeedBaseUrl = 'https://sartor.pk';
  fs.writeFileSync(
    path.join(distDir, 'rss.xml'),
    generateRssFeedXml(staticFeedBaseUrl, '/rss.xml'),
    'utf8'
  );
  fs.writeFileSync(
    path.join(distDir, 'feed.xml'),
    generateRssFeedXml(staticFeedBaseUrl, '/feed.xml'),
    'utf8'
  );
  console.log('Generated dist/rss.xml & dist/feed.xml');
}

buildStaticRoutes().catch((err) => {
  console.error('Error during static route generation:', err);
  process.exit(1);
});
