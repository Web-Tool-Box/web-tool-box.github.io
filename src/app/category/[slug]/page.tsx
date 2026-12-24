import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATEGORIES, siteConfig } from '@/config/site';
import { getToolsByCategory } from '@/config/tools.config';
import { getGuidesByCategory, GUIDES } from '@/config/guides.config';
import { ToolCategory } from '@/types/tool';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ArrowRight, Sparkles, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

const CATEGORY_EDITORIAL: Record<
  ToolCategory,
  {
    overview: string[];
    highlights: string[];
  }
> = {
  text: {
    overview: [
      'Clean, well-structured text is foundational to publishing, technical writing, SEO, and software development. Our Text & Content collection provides instant browser-based editors and analyzers that work immediately without login walls, word-count paywalls, or cloud sync delays.',
      'From checking editorial word budgets and keyword density to normalizing developer variable casing, comparing contract drafts line-by-line, or converting Markdown articles into clean HTML, every string transformation occurs directly inside JavaScript memory on your own device.',
    ],
    highlights: [
      'Real-time statistics including words, characters, sentences, reading time, and top keyword density.',
      'Zero-latency diff comparison and deterministic alphabetical, numeric, and length-based line sorting.',
      'Full Unicode support for diacritic removal, SEO URL slug generation, and browser speech synthesis.',
    ],
  },
  developer: {
    overview: [
      'Software engineers routinely handle production API payloads, JSON Web Tokens, configuration files, and regular expressions that must never leak to third-party logs. Pasting a live JWT or customer JSON response into a server-backed utility exposes sensitive claims and internal schemas.',
      'Every Developer & Code utility on WebToolBox runs strictly in your local browser runtime—using native JSON parsing, Web Crypto API (SubtleCrypto) hashing, and client-side YAML/CSV converters—so proprietary payloads stay inside your own tab.',
    ],
    highlights: [
      'Strict RFC 8259 JSON validation, formatting, minification, and nested CSV/YAML transformations.',
      'Cryptographic SHA-256/SHA-512 digest generation, RFC 4122 UUID v4 batches, and JWT claim inspection.',
      'Interactive CSS visual builders for gradients, layered box shadows, and HEX/RGB/HSL color conversion.',
    ],
  },
  image: {
    overview: [
      'Modern HTML5 Canvas and Offscreen rendering APIs make your browser a capable graphics workstation. Whether preparing lightweight WebP thumbnails to improve Core Web Vitals (LCP), cropping avatars, generating multi-size favicons, or extracting palette hex codes, local processing eliminates upload wait times.',
      'Because images are decoded and re-encoded inside local browser memory rather than sent to remote image servers, confidential screenshots, ID scans, and unreleased product mockups remain completely private.',
    ],
    highlights: [
      'Interactive JPEG, PNG, and WebP compression with instant visual comparison and quality tuning.',
      'Aspect-locked image resizing, custom cropping, and Base64 data URI generation for inline HTML/CSS.',
      'High-resolution PNG/SVG QR code creation for URLs, Wi-Fi credentials, and marketing collateral.',
    ],
  },
  pdf: {
    overview: [
      'Tax returns, signed leases, bank statements, and academic transcripts demand strict confidentiality. Uploading personal PDFs to random cloud servers carries unnecessary exposure risks and arbitrary daily file limits.',
      'Using the pure-JavaScript pdf-lib binary object engine, our PDF Documents suite reads, merges, splits, converts, and optimizes PDF structures directly inside your browser RAM without transmitting a single byte across the network.',
    ],
    highlights: [
      'Lossless page merging and selective range extraction preserving crisp vector fonts and hyperlinks.',
      'Zero file-size paywalls or per-hour task caps—constrained only by your own workstation memory.',
      'Object-stream PDF structural optimization and photo-to-PDF portfolio assembly.',
    ],
  },
  calculators: {
    overview: [
      'Sound financial, academic, and everyday planning relies on transparent formulas you can verify step by step. Our Calculators & Finance tools pair instant interactive sliders with full year-by-year amortization tables, tax breakdowns, and formula explanations.',
      'Whether modeling home mortgage interest savings, projecting long-term SIP mutual fund compounding, computing inclusive/exclusive GST invoices, or converting engineering units, every computation runs deterministically in your browser.',
    ],
    highlights: [
      'Standard reducing-balance EMI amortization schedules and annuity-based SIP wealth projections.',
      'Multi-frequency compound interest modeling (daily, monthly, quarterly, annually).',
      'Instant unit, currency formatting, date duration, percentage, BMI, and group tip splitting.',
    ],
  },
  generators: {
    overview: [
      'Modern web publishing and digital security rely on precision configuration: cryptographically random credentials, error-free meta tags, valid robots.txt directives, clean UTM campaign parameters, and verifiable QR decoding.',
      'Our Generators & Utilities collection uses the browser Web Crypto API (crypto.getRandomValues), HTML5 Canvas pixel decoding (jsQR), and real-time SERP/Open Graph previewers to prevent costly deployment mistakes before shipping.',
    ],
    highlights: [
      'Hardware-backed CSPRNG password generation and unbiased random contest selection.',
      'Client-side pixel QR code scanning via jsQR that works offline across desktop and mobile browsers.',
      'SEO meta tag, Open Graph social preview, robots.txt, and UTM link builders with instant copy.',
    ],
  },
  misc: {
    overview: [
      'Everyday writing, education, accounting, and rapid prototyping often call for specialized conversions that save tedious manual effort—from spelling out legal check amounts in words to verifying Roman numerals or measuring raw typing WPM.',
      'Our Fun & Lifestyle utilities combine fast, distraction-free interfaces with clear educational explanations covering numbering rules, keyboard accuracy, and Unicode emoji search.',
    ],
    highlights: [
      'Bidirectional Roman numeral conversion with subtractive notation validation.',
      'Check-writing number-to-words conversion supporting both International and Indian Lakhs/Crores systems.',
      'Searchable categorized Emoji keyboard and real-time WPM/accuracy typing speed benchmark.',
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(CATEGORIES).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const cat = CATEGORIES[params.slug as ToolCategory];
  if (!cat) return { title: 'Category Not Found' };

  const url = `${siteConfig.url}/category/${cat.slug}/`;

  return {
    title: `${cat.name} Online Tools - Free & In-Browser`,
    description: `Explore our collection of free ${cat.name.toLowerCase()} tools. ${cat.description} All tools run client-side without registration.`,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${cat.name} Tools - WebToolBox`,
      description: cat.description,
      url,
      type: 'website',
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}/og-default.png`,
          width: 1200,
          height: 630,
          alt: `${cat.name} Tools`,
        },
      ],
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const cat = CATEGORIES[params.slug as ToolCategory];

  if (!cat) {
    notFound();
  }

  const tools = getToolsByCategory(params.slug as ToolCategory);
  const editorial = CATEGORY_EDITORIAL[params.slug as ToolCategory];
  const categoryGuides = getGuidesByCategory(params.slug as ToolCategory);
  const guidesToShow = categoryGuides.length > 0 ? categoryGuides : GUIDES.slice(0, 2);

  return (
    <div className="min-h-screen py-8 sm:py-12 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Categories', href: '/#categories' }, { label: cat.name }]} />

        {/* Category Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{tools.length} Free In-Browser Tools</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            {cat.name} Tools
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {cat.description} Every utility executes 100% client-side inside your browser with zero server uploads.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}/`}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {tool.category}
                  </span>
                  {tool.isPopular && (
                    <span className="text-[10px] font-bold text-amber-500">Popular</span>
                  )}
                </div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {tool.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                <span>Open Tool</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Category Editorial Overview */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              About {cat.name} Utilities on WebToolBox
            </h2>
            {editorial.overview.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                <span>Key Capabilities</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {editorial.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-500 font-bold">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-800/40 space-y-3">
              <h3 className="font-bold text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Client-Side Privacy &amp; Accuracy</span>
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800/90 dark:text-emerald-200/80 leading-relaxed">
                Unlike server-backed utility sites, none of the {tools.length} tools in this category upload files or text to remote servers. Every computation runs locally in your browser tab, and each tool page includes step-by-step instructions, technical notes, and worked examples.
              </p>
            </div>
          </div>
        </section>

        {/* Related Guides */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <span>Recommended Technical Guides</span>
            </h2>
            <Link href="/guides/" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
              Browse all guides
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {guidesToShow.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all space-y-2"
              >
                <span className="text-[11px] font-semibold text-slate-400">{guide.readingTime}</span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{guide.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{guide.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
