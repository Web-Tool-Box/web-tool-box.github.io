import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service governing access to and use of WebToolBox online utilities, technical guides, and client-side processing tools.',
  alternates: {
    canonical: `${siteConfig.url}/terms/`,
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen py-10 sm:py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Terms of Service' }]} />

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Terms of Service
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: December 2026 • Effective Date: January 1, 2026
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or using WebToolBox (accessible at {siteConfig.url}, referred to as the &quot;Site&quot;), including its client-side utilities, calculators, converters, generators, and technical handbooks, you agree to be bound by these Terms of Service and our{' '}
              <Link href="/privacy/" className="text-indigo-600 dark:text-indigo-400 underline">
                Privacy Policy
              </Link>
              . If you do not agree to any portion of these terms, please discontinue using the Site.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Permitted &amp; Acceptable Use</h2>
            <p>
              WebToolBox provides free browser-based utilities for personal, academic, software development, design, and commercial productivity tasks. You agree not to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Attempt to disrupt, overload, scrape at abusive rates, or interfere with the static hosting infrastructure serving the Site.</li>
              <li>Use the Site or any generated output for unlawful, fraudulent, harassing, or malicious activities.</li>
              <li>Misrepresent automated calculator outputs as certified legal, medical, accounting, or regulatory advice.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Client-Side Processing &amp; User Content Ownership</h2>
            <p>
              You retain 100% ownership and intellectual property rights over every file, image, PDF, text document, source code snippet, and calculation you process through WebToolBox. Because every utility runs strictly inside your local browser memory without server transmission, WebToolBox has zero access to, and claims zero rights over, your inputs or exported files.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Accuracy, Warranties &amp; Limitation of Liability</h2>
            <p>
              While we validate algorithms, formulas, and browser APIs according to our{' '}
              <Link href="/editorial-standards/" className="text-indigo-600 dark:text-indigo-400 underline">
                Editorial &amp; Engineering Standards
              </Link>
              , all tools, outputs, and informational articles are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without express or implied warranties of merchantability, fitness for a particular purpose, or uninterrupted availability.
            </p>
            <p>
              In no event shall WebToolBox or its maintainers be liable for any direct, indirect, incidental, or consequential damages arising from reliance on tool outputs, browser memory limits, or temporary data loss before downloading your work. Always verify critical financial, legal, production code, or health figures independently.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">5. Third-Party Links &amp; Advertising</h2>
            <p>
              To remain free without subscriptions or paywalls, the Site displays third-party advertisements through Google AdSense and may link to external reference documentation. We do not endorse or assume responsibility for the content, terms, or privacy practices of external third-party websites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">6. Changes to Terms</h2>
            <p>
              We may revise these Terms of Service periodically as new tools and features are added. Continued use of the Site following updates constitutes acceptance of the revised terms.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
