import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'WebToolBox Disclaimer covering financial calculators, tax estimators, health indicators, cryptographic utilities, and technical guides.',
  alternates: {
    canonical: `${siteConfig.url}/disclaimer/`,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen py-10 sm:py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Disclaimer
          </h1>
          <p className="text-xs text-slate-500">
            Last Updated: December 2026 • Effective Date: January 1, 2026
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Financial, Investment &amp; Tax Calculations</h2>
            <p>
              Calculators hosted on WebToolBox—including the Loan &amp; Home EMI Calculator, SIP Mutual Fund Calculator, Compound Interest Calculator, GST Calculator, Percentage Calculator, and Tip Splitter—are provided strictly for general educational, planning, and illustrative estimation purposes.
            </p>
            <p>
              Actual loan terms, bank amortization rounding, lender processing fees, mutual fund expense ratios, market volatility, and regional tax regulations vary significantly across institutions and jurisdictions. WebToolBox does not provide personalized investment, tax, or financial advice. Always consult a licensed financial planner or certified public accountant before making binding financial decisions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Health &amp; Wellness Indicators</h2>
            <p>
              The Body Mass Index (BMI) Calculator computes standard anthropometric ratios solely as an educational reference. BMI does not distinguish between lean muscle mass and body fat, nor does it account for age, frame size, bone density, or clinical history. Outputs do not constitute medical diagnosis or treatment recommendations—consult a qualified healthcare provider regarding personal health decisions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Developer, Security &amp; Document Tools</h2>
            <p>
              While our JSON, Regex, JWT, Hash, Image, and PDF utilities execute accurately inside modern browser engines, you remain responsible for keeping backups of original files and verifying outputs before deploying configuration files, legal PDFs, or production code. See our{' '}
              <Link href="/editorial-standards/" className="text-indigo-600 dark:text-indigo-400 underline">
                Editorial &amp; Engineering Standards
              </Link>{' '}
              for details on how our utilities are tested.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. External Links &amp; Advertising Notice</h2>
            <p>
              Certain pages link to external standards bodies or documentation resources for user convenience. Advertisements displayed via Google AdSense are served independently and do not imply endorsement by WebToolBox.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
