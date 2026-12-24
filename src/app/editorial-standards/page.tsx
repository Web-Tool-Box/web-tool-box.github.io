import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ShieldCheck, CheckCircle2, Code2, RefreshCw } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Editorial & Engineering Standards',
  description:
    'Learn how WebToolBox builds, verifies, curates, and maintains 60+ client-side utilities and technical guides with strict privacy and specification accuracy.',
  alternates: {
    canonical: `${siteConfig.url}/editorial-standards/`,
  },
};

export default function EditorialStandardsPage() {
  return (
    <div className="min-h-screen py-10 sm:py-16 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs items={[{ label: 'Editorial & Engineering Standards' }]} />

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Editorial &amp; Engineering Standards
          </h1>
          <p className="text-sm text-slate-500">
            How we engineer, verify, and continuously maintain our browser-based tools and documentation.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 space-y-8 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>1. Zero-Upload Client-Side Architecture</span>
            </h2>
            <p>
              Every utility hosted on WebToolBox is architected to execute strictly inside the user&apos;s browser runtime using standardized Web APIs (HTML5 Canvas, Web Crypto API, FileReader, Web Speech API) and audited client-side packages such as <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">pdf-lib</code>, <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">js-yaml</code>, <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">qrcode</code>, and <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs">jsqr</code>.
            </p>
            <p>
              Because no backend server receives user payloads, confidential PDFs, source code, tokens, and personal financial inputs remain strictly inside local device RAM.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-500" />
              <span>2. Mathematical &amp; Specification Accuracy</span>
            </h2>
            <p>
              Before publishing or updating any calculator, parser, or encoder, we verify edge cases against authoritative technical standards:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li><strong>Data Interchange Tools:</strong> JSON parsing follows RFC 8259; UUID generation uses cryptographically secure <code className="text-xs">crypto.randomUUID()</code> (RFC 4122 v4); Base64 and URL encoders handle full multi-byte UTF-8 text reliably.</li>
              <li><strong>Financial &amp; Math Calculators:</strong> EMI, SIP, and Compound Interest utilities follow standard reducing-balance and time-value-of-money formulas with year-by-year amortization verification.</li>
              <li><strong>Cryptographic Utilities:</strong> Hash digests (SHA-1, SHA-256, SHA-384, SHA-512) run through the browser&apos;s native <code className="text-xs">SubtleCrypto</code> engine rather than unverified shortcuts.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-indigo-500" />
              <span>3. Educational Depth &amp; Documentation Standards</span>
            </h2>
            <p>
              A utility without context often leads to misuse—such as pasting sensitive JWTs into untrusted servers, selecting JPEG instead of WebP for transparent logos, or misreading cron weekday numbering. Each tool page and companion{' '}
              <Link href="/guides/" className="text-indigo-600 dark:text-indigo-400 underline font-semibold">
                Technical Handbook
              </Link>{' '}
              provides worked examples, formula breakdowns, format comparisons, and practical edge-case warnings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-indigo-500" />
              <span>4. Ongoing Curation &amp; Maintenance</span>
            </h2>
            <p>
              WebToolBox is continuously curated and maintained. Broken browser APIs, deprecated syntax behaviors, or edge-case formatting bugs are tested and patched in our public source repository, and documentation is regularly expanded as browser capabilities evolve.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
