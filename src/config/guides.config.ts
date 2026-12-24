import { ToolCategory } from '@/types/tool';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeExample?: {
    label: string;
    code: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  relatedTools: string[];
  sections: GuideSection[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'json-formatting-validation-and-api-debugging-guide',
    title: 'Complete Guide to JSON Formatting, Validation, CSV/YAML Conversion & API Debugging',
    description:
      'Learn strict RFC 8259 JSON syntax rules, how to eliminate common parsing errors, when to use CSV or YAML instead of JSON, and safe client-side debugging habits.',
    category: 'developer',
    readingTime: '7 min read',
    publishedAt: '2026-10-14',
    updatedAt: '2026-12-20',
    author: 'WebToolBox Engineering Team',
    relatedTools: ['json-formatter', 'json-to-csv', 'json-to-yaml', 'jwt-decoder'],
    sections: [
      {
        heading: 'Why Strict JSON Syntax Breaks So Easily in Production',
        paragraphs: [
          'JavaScript Object Notation (JSON) looks deceptively similar to JavaScript object literals, which causes one of the most frequent sources of bugs for developers: writing valid JavaScript that is invalid JSON. Under RFC 8259, JSON enforces strict grammatical rules that leave zero room for forgiving syntax.',
          'Every property key must be enclosed in double quotes rather than single quotes or bare identifiers. Trailing commas after the final element of an array or object are strictly forbidden, even though modern JavaScript and TypeScript allow them. Comments such as // or /* ... */ are also disallowed in standard JSON payloads because JSON was designed strictly as a wire data interchange format rather than a human-authored configuration language.',
        ],
        bullets: [
          'Always wrap keys and string literals in standard ASCII double quotes (").',
          'Remove trailing commas before closing brackets (]) and braces (}).',
          'Escape control characters inside strings—especially literal newlines (\\n), tabs (\\t), and backslashes (\\\\).',
          'Represent absent values with lowercase null, never undefined or NaN.',
        ],
        codeExample: {
          label: 'Invalid JavaScript-style Object vs. Valid RFC 8259 JSON',
          code: `// INVALID JSON (single quotes, unquoted key, trailing comma)
{
  name: 'WebToolBox',
  'version': 2.0,
}

// VALID JSON
{
  "name": "WebToolBox",
  "version": 2.0
}`,
        },
      },
      {
        heading: 'Beautifying vs. Minifying: Choosing the Right Representation',
        paragraphs: [
          'During active software development, human readability is paramount. Pretty-printing (beautifying) JSON with consistent 2-space or 4-space indentation exposes nesting depth, misspelled keys, null arrays, and schema drift at a glance. When inspecting a 400-line REST or GraphQL payload, structured indentation turns an unreadable wall of text into a scannable hierarchy.',
          'Conversely, production environments prioritize byte size and network throughput. Minifying JSON strips every non-essential space, tab, and newline character outside string literals. On large API responses or cached configuration blobs stored inside browser localStorage, minification routinely cuts payload weight by 20% to 40% before gzip or Brotli compression is even applied.',
        ],
      },
      {
        heading: 'When to Convert JSON into CSV or YAML',
        paragraphs: [
          'JSON excels at representing hierarchical, arbitrarily nested application state, but it is rarely the most ergonomic format for human spreadsheets or DevOps infrastructure manifests. Converting JSON arrays into CSV makes API exports immediately inspectable in Excel, Google Sheets, and SQL import pipelines—provided nested keys are flattened cleanly with dot notation such as user.address.city.',
          'For Kubernetes manifests, GitHub Actions workflows, and Docker Compose files, YAML is generally preferred over JSON because YAML supports inline comments, multi-line strings, and cleaner indentation without brace noise. Keeping conversions lossless between JSON and YAML lets platform engineers validate complex YAML structures against JSON Schema validators reliably.',
        ],
      },
      {
        heading: 'Why Sensitive Payloads Should Never Be Pasted Into Server-Side Formatters',
        paragraphs: [
          'Developers frequently copy production API responses, JWT claims, database rows, or customer PII directly into the first online formatter they find. Many legacy web utilities send the pasted payload to a remote backend endpoint to run formatting and return the result, unintentionally exposing bearer tokens, emails, or proprietary schemas to third-party server logs.',
          'Running JSON parsing, CSV flattening, and YAML serialization purely inside the browser via native JSON.parse and client-side JavaScript guarantees that sensitive payloads remain strictly inside your machine memory.',
        ],
      },
    ],
  },
  {
    slug: 'client-side-pdf-processing-privacy-and-optimization-guide',
    title: 'How Client-Side PDF Processing Works: Merging, Splitting & Optimizing Documents Safely',
    description:
      'Understand the security risks of server-based PDF editors, how in-browser PDF manipulation works with binary object streams, and practical tips for reducing PDF file sizes.',
    category: 'pdf',
    readingTime: '6 min read',
    publishedAt: '2026-10-19',
    updatedAt: '2026-12-20',
    author: 'WebToolBox Engineering Team',
    relatedTools: ['pdf-merge', 'pdf-split', 'images-to-pdf', 'pdf-compress'],
    sections: [
      {
        heading: 'The Hidden Privacy Cost of Traditional Online PDF Tools',
        paragraphs: [
          'PDF documents are among the most sensitive files people handle every day: signed employment contracts, tax filings, bank statements, medical records, passport scans, and legal exhibits. When you upload those files to a conventional server-side PDF website, your document leaves your device, crosses third-party infrastructure, and is written to remote temporary disks—often with unclear retention windows.',
          'Modern browser capabilities have completely eliminated the technical need for server uploads in everyday PDF tasks. With TypedArrays (Uint8Array), FileReader, Blob URLs, and pure-JavaScript PDF object libraries such as pdf-lib, your browser can read, reorder, extract, assemble, and save standard PDF binary structures locally in milliseconds.',
        ],
      },
      {
        heading: 'Inside a PDF File: Objects, Cross-Reference Tables & Object Streams',
        paragraphs: [
          'A PDF document is essentially a graph of numbered objects—pages, font dictionaries, vector drawing streams, embedded JPEG/Flate images, and metadata—indexed by a cross-reference table. When you merge two PDFs in the browser, the client-side engine parses both object trees, copies the chosen page dictionaries and their referenced resources into a fresh document catalog, and rebuilds clean cross-reference pointers without re-rasterizing vector text.',
          'Because vector text and embedded fonts are copied structurally rather than converted to screenshots, text remains sharp at any zoom level, searchable with Ctrl+F, and clickable for embedded hyperlinks.',
        ],
      },
      {
        heading: 'Practical Strategies to Shrink Oversized PDFs Before Emailing',
        paragraphs: [
          'Job portals, government visa portals, and university admissions systems routinely impose strict 2 MB or 5 MB upload caps. Most bloated PDFs come from one of two sources: unreferenced incremental revision data accumulated across edits, or uncompressed high-DPI camera scans.',
        ],
        bullets: [
          'Structural Object Compression: Re-saving the PDF with object stream compression collapses redundant metadata and strips orphaned objects losslessly.',
          'Pre-Compress Embedded Photos: When creating a PDF from smartphone photos or scanned documents, resize and compress the JPEG images to 150 DPI web resolution before assembling them into a PDF.',
          'Split Unneeded Appendices: If a recipient only needs pages 4 through 9 of a 60-page report, extract only those pages rather than sending the entire packet.',
        ],
      },
    ],
  },
  {
    slug: 'web-image-optimization-jpeg-png-webp-compression-guide',
    title: 'Web Image Optimization Guide: JPEG vs. PNG vs. WebP, Resizing & Base64 Trade-Offs',
    description:
      'A practical guide for developers and creators on choosing between JPEG, PNG, and WebP, sizing images for Core Web Vitals, and knowing when Base64 data URIs help or hurt.',
    category: 'image',
    readingTime: '7 min read',
    publishedAt: '2026-10-25',
    updatedAt: '2026-12-21',
    author: 'WebToolBox Engineering Team',
    relatedTools: ['image-compressor', 'image-resizer', 'image-format-converter', 'image-to-base64', 'favicon-generator'],
    sections: [
      {
        heading: 'Why Image Payloads Dominate Page Load Speed & LCP',
        paragraphs: [
          'Across the modern web, unoptimized images routinely account for over 60% of total downloaded page bytes. Uploading a 4000x3000 smartphone photograph directly into a blog post forces every visitor to download 4 to 8 megabytes for a container that only renders 800 pixels wide on screen—directly degrading Largest Contentful Paint (LCP) and mobile battery life.',
          'Effective image optimization combines two distinct steps: resizing pixel dimensions to match the largest display container (plus 2x for Retina clarity when needed), and selecting the ideal compression codec and quality factor.',
        ],
      },
      {
        heading: 'Choosing the Right Format: WebP vs. JPEG vs. PNG',
        paragraphs: [
          'Each image format balances compression efficiency, alpha transparency, and sharp-edge fidelity differently. Picking the wrong format can triple file size for zero visual gain.',
        ],
        bullets: [
          'WebP (Recommended Default): Supports both lossy and lossless compression as well as alpha transparency. Typically 25% to 35% smaller than comparable JPEGs and up to 50% smaller than PNGs across modern browsers.',
          'JPEG (Photographs): Ideal for gradients, portraits, and natural scenes when broad legacy compatibility is required. Setting quality between 75% and 85% yields dramatic file savings with imperceptible visual loss.',
          'PNG (UI & Sharp Text): Lossless compression suited for screenshots with crisp typography, geometric logos, and icons where JPEG block artifacts would blur edges.',
        ],
      },
      {
        heading: 'The Truth About Image-to-Base64 Data URIs',
        paragraphs: [
          'Converting an image into a Base64 data URI allows you to inline graphics directly inside HTML, CSS, or JSON without an additional HTTP round-trip. However, Base64 encoding expands raw binary size by approximately 33%, and inlined images cannot be cached separately by the browser across multiple pages.',
          'As a practical rule of thumb, reserve Base64 encoding for tiny assets under 4 KB—such as inline SVG/PNG UI icons, email template headers, or single-file HTML widgets—and serve larger photography as standalone WebP or JPEG files.',
        ],
      },
    ],
  },
  {
    slug: 'loan-emi-sip-and-compound-interest-formulas-explained',
    title: 'Understanding Loan EMI, SIP Returns & Compound Interest Formulas with Real Math',
    description:
      'Learn the exact math behind reducing-balance loan EMIs, systematic monthly investment plans (SIP), and compounding frequencies so you can make smarter financial comparisons.',
    category: 'calculators',
    readingTime: '8 min read',
    publishedAt: '2026-11-02',
    updatedAt: '2026-12-21',
    author: 'WebToolBox Finance & Math Desk',
    relatedTools: ['emi-calculator', 'sip-calculator', 'compound-interest-calculator', 'percentage-calculator', 'gst-calculator'],
    sections: [
      {
        heading: 'How Reducing-Balance EMI Calculation Actually Works',
        paragraphs: [
          'When taking a home mortgage, auto loan, or personal loan, lenders quote a single monthly Equated Monthly Installment (EMI) that remains constant throughout the loan tenure (assuming a fixed interest rate). Yet behind the scenes, the split between interest and principal shifts every single month.',
          'In the early years of a 20-year mortgage, the unpaid principal balance is near its peak, meaning up to 70%–80% of your monthly installment goes strictly toward interest charges. As principal gradually declines, each subsequent month charges interest on a smaller remaining balance, accelerating equity build-up in later years.',
        ],
        codeExample: {
          label: 'Standard Reducing-Balance EMI Formula',
          code: `EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)

Where:
  P = Principal Loan Amount
  r = Monthly Interest Rate = (Annual Rate / 12) / 100
  n = Total Number of Monthly Installments = Years * 12`,
        },
      },
      {
        heading: 'The Impact of Interest Rates & Prepayments on Total Cost',
        paragraphs: [
          'Because compound interest multiplies across hundreds of monthly periods, small rate differences create huge lifetime cost gaps. On a $300,000 30-year mortgage, dropping the annual interest rate from 7.5% to 6.5% reduces the monthly EMI by roughly $200 and saves over $72,000 in cumulative interest.',
          'Paying just one extra EMI per year directly toward principal in the first decade trims years off the repayment schedule because every dollar of early principal reduction eliminates future compounding interest on that dollar.',
        ],
      },
      {
        heading: 'Systematic Investment Plans (SIP) vs. Lumpsum Compounding',
        paragraphs: [
          'A Systematic Investment Plan invests a fixed amount every month regardless of market highs or lows. This enforces rupee/dollar-cost averaging: your fixed contribution automatically purchases more fund units when market prices dip and fewer units when valuations peak.',
          'Unlike a single lumpsum investment that compounds from day one for n full years, each monthly SIP installment compounds for a progressively shorter horizon—the first deposit compounds for n months, the second for n-1 months, and so on—forming a geometric annuity series.',
        ],
        codeExample: {
          label: 'Future Value of Monthly Annuity (SIP Formula)',
          code: `Maturity = P * [ ((1 + i)^n - 1) / i ] * (1 + i)

Where:
  P = Monthly SIP Deposit
  i = Expected Monthly Return Rate = (Annual CAGR / 12) / 100
  n = Total Months`,
        },
      },
    ],
  },
  {
    slug: 'jwt-security-cryptographic-hashing-and-password-entropy',
    title: 'JWT Security, Cryptographic Hashing (SHA-256 vs. MD5) & Password Entropy Explained',
    description:
      'Learn how JSON Web Tokens encode claims, why Base64 is not encryption, why MD5 is unsafe for passwords, and how entropy bits measure true password strength.',
    category: 'developer',
    readingTime: '8 min read',
    publishedAt: '2026-11-08',
    updatedAt: '2026-12-22',
    author: 'WebToolBox Security Research',
    relatedTools: ['jwt-decoder', 'hash-generator', 'password-generator', 'base64-encoder-decoder', 'uuid-generator'],
    sections: [
      {
        heading: 'Decoding vs. Decrypting: The Most Common Misconception About JWTs',
        paragraphs: [
          'A JSON Web Token (JWT) consists of three dot-separated segments: Header.Payload.Signature. Both the Header and the Payload are Base64URL-encoded JSON strings—NOT encrypted ciphertext. Anyone who intercepts a standard JWS token in browser storage, HTTP headers, or network logs can decode the payload instantly without knowing any secret key.',
          'The third segment, the cryptographic signature (such as HMAC-SHA256 or RS256), guarantees integrity and authenticity rather than secrecy. It proves the token was issued by a trusted server and has not been altered in transit. Never place passwords, API secrets, or confidential PII inside standard JWT claims.',
        ],
      },
      {
        heading: 'MD5 vs. SHA-1 vs. SHA-256 vs. SHA-512',
        paragraphs: [
          'Cryptographic hash functions map arbitrary input data to a fixed-length digest deterministically. Even changing a single bit flips roughly half of the output bits (the avalanche effect).',
        ],
        bullets: [
          'MD5 (128-bit) & SHA-1 (160-bit): Fast legacy checksums still useful for non-adversarial file integrity checks, but cryptographically broken against collision attacks. Never use for security signatures or password storage.',
          'SHA-256 & SHA-512 (SHA-2 Family): Modern industry-standard cryptographic digests used in TLS certificates, Git commits, package checksums, and JWT HMAC verification.',
          'Password Storage Note: Even SHA-256 is too fast on modern GPUs for raw password hashing—production auth systems use memory-hard slow key derivation functions like Argon2id or bcrypt with unique per-user salts.',
        ],
      },
      {
        heading: 'Measuring Real Password Strength with Entropy Bits',
        paragraphs: [
          'Human-chosen passwords with predictable substitutions like P@ssw0rd2026 feel complex but crumble rapidly against dictionary and rule-based cracking. True cryptographic strength comes from randomness and length, measured in bits of entropy: E = L * log2(R), where L is character length and R is the size of the uniformly sampled symbol pool.',
          'Using window.crypto.getRandomValues() with a 16-character password drawn from uppercase, lowercase, digits, and symbols yields over 104 bits of entropy—practically infeasible to brute-force.',
        ],
      },
    ],
  },
  {
    slug: 'regular-expressions-practical-handbook-and-patterns',
    title: 'Regular Expressions (Regex) Practical Handbook: Flags, Anchors & Common Patterns',
    description:
      'Master regex character classes, quantifiers, lookaheads, and flags (g, i, m) with practical, production-tested validation and extraction patterns.',
    category: 'developer',
    readingTime: '7 min read',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-22',
    author: 'WebToolBox Engineering Team',
    relatedTools: ['regex-tester', 'find-and-replace', 'slug-generator', 'url-encoder-decoder'],
    sections: [
      {
        heading: 'Core Building Blocks Every Developer Uses Daily',
        paragraphs: [
          'Regular expressions provide a concise algebraic language for matching, validating, and transforming text patterns across editors, backend APIs, and log analyzers. Nearly 90% of practical regex tasks rely on a compact set of anchors, character classes, and quantifiers.',
        ],
        bullets: [
          'Anchors (^ and $): Pin matches to the start and end of a string (or line when the m multiline flag is active). Always anchor validation regexes so partial matches do not slip through.',
          'Character Classes (\\d, \\w, \\s, [a-z]): Match digits, word characters, whitespace, or explicit ranges concisely.',
          'Quantifiers (*, +, ?, {m,n}): Control repetition counts. Appending ? makes a quantifier lazy (.*?) instead of greedy (.*), preventing accidental over-matching across delimiters.',
          'Flags (g, i, m): Global (g) finds every match instead of stopping at the first; Case-Insensitive (i) ignores letter casing; Multiline (m) lets ^ and $ match line boundaries.',
        ],
      },
      {
        heading: 'Avoiding Catastrophic Backtracking (ReDoS)',
        paragraphs: [
          'Nested quantifiers such as (a+)+ or overlapping alternations can trigger exponential backtracking in NFA regex engines when fed crafted invalid input, freezing a browser tab or Node.js event loop.',
          'Keep patterns deterministic by replacing ambiguous wildcards like .* with negated character classes such as [^"]* when matching quoted strings, and test edge-case inputs in a sandboxed regex tester before shipping validation rules to production.',
        ],
      },
    ],
  },
  {
    slug: 'technical-seo-meta-tags-open-graph-and-robots-txt-checklist',
    title: 'Technical SEO Checklist: Meta Tags, Open Graph Cards, Robots.txt & Clean URL Slugs',
    description:
      'Learn exact character limits for title and description tags, how social platforms parse Open Graph metadata, and how to configure robots.txt without accidentally blocking Google.',
    category: 'generators',
    readingTime: '7 min read',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-22',
    author: 'WebToolBox SEO Team',
    relatedTools: ['meta-tag-generator', 'open-graph-preview', 'robots-txt-generator', 'utm-link-builder', 'slug-generator'],
    sections: [
      {
        heading: 'Crafting Search Snippets That Earn Clicks Without Truncation',
        paragraphs: [
          'Google renders search result titles inside a pixel-width container roughly 580–600 pixels wide, which corresponds to approximately 50–60 characters for typical proportional fonts. Putting your primary topic near the front of the title guarantees visitors see the core subject even on narrow mobile screens.',
          'Meta descriptions do not act as a direct ranking factor, yet they strongly influence organic click-through rate (CTR). Aim for 135–155 characters summarizing the concrete benefit of the page and aligning closely with search intent.',
        ],
      },
      {
        heading: 'Open Graph & Twitter Card Metadata for Rich Social Previews',
        paragraphs: [
          'When links are shared on LinkedIn, X/Twitter, Slack, WhatsApp, or Discord, crawlers look for og:title, og:description, og:image, and twitter:card tags inside the initial server-rendered HTML <head>. Always use absolute HTTPS URLs for og:image (ideally 1200x630 pixels) because relative paths frequently fail to resolve in messaging apps.',
        ],
      },
      {
        heading: 'Robots.txt Pitfalls & Canonical Hygiene',
        paragraphs: [
          'A single misplaced slash in robots.txt (Disallow: /) blocks search crawlers from indexing your entire website. Reserve Disallow directives strictly for private admin paths or duplicate parameter endpoints—never block CSS or JavaScript bundles that Googlebot needs to render your layout properly, and never use robots.txt to hide sensitive pages (use authentication or noindex instead).',
          'Finally, keep URL slugs lowercase, hyphen-delimited, and free of trailing filler words or accents so both search engines and human readers parse URL hierarchy effortlessly.',
        ],
      },
    ],
  },
  {
    slug: 'modern-css-color-spaces-gradients-and-box-shadows',
    title: 'Modern CSS Design Math: HEX vs. RGB vs. HSL, Gradients & Multi-Layer Box Shadows',
    description:
      'Discover why HSL simplifies UI design systems, how linear and radial gradient color stops work, and how layered CSS shadows create natural elevation.',
    category: 'developer',
    readingTime: '6 min read',
    publishedAt: '2026-11-25',
    updatedAt: '2026-12-23',
    author: 'WebToolBox UI Engineering',
    relatedTools: ['color-converter', 'css-gradient-generator', 'box-shadow-generator', 'color-picker-image'],
    sections: [
      {
        heading: 'Why Designers Prefer HSL Over Raw HEX During System Building',
        paragraphs: [
          'HEX codes like #4F46E5 and RGB triplets like rgb(79, 70, 229) map directly to hardware subpixel intensities, making them difficult for humans to adjust intuitively. Wanting a 15% lighter hover state or a muted dark-mode border requires guessing how all three red, green, and blue channels move together.',
          'HSL (Hue, Saturation, Lightness) separates color identity (Hue 0–360°), vibrancy (Saturation 0–100%), and brightness (Lightness 0–100%). Keeping Hue constant while stepping Lightness from 95% down to 15% produces harmonious UI palettes, hover states, and accessible contrast ramps systematically.',
        ],
      },
      {
        heading: 'Layered Box Shadows & Smooth CSS Gradients',
        paragraphs: [
          'Single-layer CSS box-shadows with large blur radii often look muddy or artificial. Real-world lighting combines a tight ambient contact shadow directly beneath an object with a softer, wider directional key shadow.',
          'Similarly, smooth gradients avoid muddy gray midpoints by choosing adjacent hue angles (such as indigo at 235° blending into violet at 265° and fuchsia at 295°) rather than jumping across opposite sides of the color wheel.',
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category: ToolCategory): GuideArticle[] {
  return GUIDES.filter((g) => g.category === category);
}
