import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, ShieldCheck, Cpu, Layers, HelpCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { GUIDES } from '@/config/guides.config';
import { HomeClient } from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: `${siteConfig.name} - 60+ Free Online In-Browser Tools (No Signup)`,
  description: siteConfig.description,
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
  openGraph: {
    url: `${siteConfig.url}/`,
  },
};

const HOME_FAQ = [
  {
    q: 'Are files and text processed on a remote server?',
    a: 'No. Every converter, PDF editor, image compressor, hash calculator, and text utility on WebToolBox runs 100% locally inside your browser using JavaScript, HTML5 Canvas, Web Crypto API, and client-side libraries like pdf-lib and jsQR.',
  },
  {
    q: 'Do I need an account or paid plan to use PDF and developer tools?',
    a: 'No signup, email verification, or credit card is required. All 60+ tools and technical handbooks are completely free to use with no daily file limits.',
  },
  {
    q: 'Why does WebToolBox include detailed technical guides and worked examples?',
    a: 'Tools are only half the workflow. Understanding when to choose WebP over PNG, why JWT payloads are Base64URL-encoded rather than encrypted, or how reducing-balance loan EMIs amortize prevents costly errors in production and everyday work.',
  },
  {
    q: 'Can I use these tools offline or on mobile devices?',
    a: 'Once a tool page loads in Chrome, Safari, Firefox, or Edge—on desktop or mobile—the processing logic runs completely on your device without needing backend server round-trips.',
  },
];

export default function HomePage() {
  const webSiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    publisher: { '@id': `${siteConfig.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${siteConfig.url}/#webapp`,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    publisher: { '@id': `${siteConfig.url}/#organization` },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <HomeClient />

      {/* Editorial Guides, Architecture & Workflows (Server-Rendered Static Content) */}
      <div className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-14 sm:py-20 space-y-16">
        {/* Featured Technical Guides */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <BookOpen className="w-4 h-4" />
                <span>Knowledge Base</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                In-Depth Technical Handbooks &amp; Guides
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Step-by-step engineering tutorials, security breakdowns, SEO checklists, and mathematical references written to complement our interactive utilities.
              </p>
            </div>
            <Link
              href="/guides/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <span>View all {GUIDES.length} guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {GUIDES.slice(0, 4).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 transition-all group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-slate-400">{guide.readingTime}</span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 leading-snug">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {guide.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Read Handbook</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Architecture & Workflow Value */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Privacy by Architecture, Not Policy Alone
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Most free online utilities transmit your JSON payloads, JWT credentials, images, and PDF contracts to remote backend workers. WebToolBox eliminates server uploads altogether by executing every parser, encoder, and file transformer locally inside your browser sandbox.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Built on Native Browser Standards
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                We leverage native <code className="text-xs">SubtleCrypto</code> for SHA hashes, <code className="text-xs">crypto.getRandomValues</code> for secure passwords and UUIDs, HTML5 Canvas for lossless image resizing and QR decoding, and <code className="text-xs">pdf-lib</code> for structural PDF manipulation.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Curated Multi-Discipline Workflows
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                From developers debugging REST APIs and cron jobs to writers auditing keyword density, designers crafting CSS gradients, and homeowners modeling mortgage prepayments, every tool pairs live controls with concrete reference examples. Read our{' '}
                <Link href="/editorial-standards/" className="text-indigo-600 dark:text-indigo-400 underline font-semibold">
                  Editorial &amp; Engineering Standards
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Homepage FAQ */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-500" />
              <span>Common Questions About WebToolBox</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOME_FAQ.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {item.q}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
