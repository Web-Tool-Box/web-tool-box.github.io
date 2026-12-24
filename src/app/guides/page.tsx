import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { GUIDES } from '@/config/guides.config';
import { CATEGORIES, siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Practical Developer, SEO, PDF & Finance Guides',
  description:
    'In-depth technical handbooks, math formulas, security breakdowns, and privacy-first workflows covering JSON, PDFs, image optimization, regex, SEO, and personal finance.',
  alternates: {
    canonical: `${siteConfig.url}/guides/`,
  },
  openGraph: {
    title: 'WebToolBox Knowledge Base & Technical Guides',
    description:
      'Step-by-step engineering handbooks, mathematical formulas, and practical tutorials.',
    url: `${siteConfig.url}/guides/`,
    type: 'website',
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen py-10 sm:py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: 'Guides & Handbooks' }]} />

        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Original Technical Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Practical Guides &amp; Technical Handbooks
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore deep-dive engineering references, security explainers, financial math breakdowns, and web performance checklists written to accompany our interactive browser utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GUIDES.map((guide) => {
            const cat = CATEGORIES[guide.category];
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}/`}
                className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-xl transition-all group flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                      {cat.name}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readingTime}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Read Full Handbook</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>Editorial Review &amp; Curation</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Every guide and accompanying browser utility is reviewed against official RFC specifications, financial formulas, and browser API standards. Read more about our verification workflow on our{' '}
            <Link href="/editorial-standards/" className="text-indigo-600 dark:text-indigo-400 underline font-semibold">
              Editorial &amp; Engineering Standards
            </Link>{' '}
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
