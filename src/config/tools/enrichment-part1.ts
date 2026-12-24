import { ToolExample } from '@/types/tool';

export interface ToolEnrichment {
  deepDive: string[];
  examples: ToolExample[];
}

export const ENRICHMENT_PART_1: Record<string, ToolEnrichment> = {
  // === TEXT TOOLS (10) ===
  'word-counter': {
    deepDive: [
      'Word and character metrics depend heavily on tokenization rules. Whitespace-delimited word counters split on spaces, tabs, and newlines while treating hyphenated phrases cleanly, whereas character-without-spaces strips every whitespace code point to reflect pure glyph volume—critical for SMS billing segments (160 GSM-7 characters) and ad headlines.',
      'Beyond raw counts, analyzing keyword density helps writers avoid unintentional word repetition while maintaining strong topical relevance. Reading time (200 words per minute) and speaking time (130 words per minute) allow educators, podcasters, and blog authors to calibrate pacing before recording or publishing.',
    ],
    examples: [
      {
        title: 'SEO Meta Description & Social Copy Audit',
        input: 'Compare client-side JSON formatters vs. server tools. Keep sensitive payloads private inside your browser tab.',
        output: '16 words • 114 characters • 99 no-spaces • 2 sentences • ~1 min read',
        explanation: 'Fits comfortably inside Google\'s ~155-character meta description cap and X/Twitter\'s 280-character post limit.',
      },
    ],
  },
  'case-converter': {
    deepDive: [
      'Automated capitalization conversions handle two very different domains: natural-language editorial prose and strict programming identifiers. Editorial Title Case keeps short prepositions and conjunctions lowercase unless positioned at the beginning or end, whereas Sentence case capitalizes only the opening letter after terminal punctuation.',
      'For software development, naming conventions map directly to language ecosystems: camelCase for JavaScript properties, PascalCase for React components and TypeScript interfaces, snake_case for PostgreSQL columns and Python functions, and kebab-case for CSS selectors and SEO URLs.',
    ],
    examples: [
      {
        title: 'API Field & URL Slug Normalization',
        input: 'user account billing address',
        output: 'camelCase: userAccountBillingAddress | snake_case: user_account_billing_address | kebab-case: user-account-billing-address',
        explanation: 'Converts one human-readable phrase into multiple language-specific identifier conventions without manual retyping.',
      },
    ],
  },
  'text-diff-checker': {
    deepDive: [
      'Line-by-line text comparison relies on longest common subsequence (LCS) algorithms to isolate minimal insertions, deletions, and unchanged anchors between two revisions. Unlike quick visual skimming, algorithmic diffing reliably catches subtle single-character configuration drift such as trailing slashes, altered port numbers, or modified boolean flags.',
      'When auditing contracts, `.env.example` templates, or SQL migration scripts, reviewing unified additions and deletions side by side dramatically reduces merge mistakes and overlooked clause edits.',
    ],
    examples: [
      {
        title: 'Configuration File Drift Detection',
        input: 'Left: CACHE_TTL=300 / DEBUG=false  |  Right: CACHE_TTL=600 / DEBUG=true',
        output: '- CACHE_TTL=300 (+ CACHE_TTL=600), - DEBUG=false (+ DEBUG=true)',
        explanation: 'Immediately isolates both modified configuration values without scanning dozens of unchanged environment keys.',
      },
    ],
  },
  'lorem-ipsum-generator': {
    deepDive: [
      'Derived from Marcus Tullius Cicero\'s 45 BC philosophical treatise "De Finibus Bonorum et Malorum", Lorem Ipsum remains the typography standard because its letter frequencies and word-length distribution closely mimic natural Western European prose without distracting stakeholders during visual layout reviews.',
      'Using realistic paragraph, sentence, or HTML `<p>` list blocks lets UI engineers verify line-height rhythm, card truncation (`line-clamp`), responsive wrapping, and typographic contrast before final copywriting arrives.',
    ],
    examples: [
      {
        title: 'Two-Paragraph Card & Article Layout Mockup',
        input: 'Type: Paragraphs • Count: 2 • Wrap in HTML <p> tags',
        output: '<p>Lorem ipsum dolor sit amet...</p>\n<p>Ut enim ad minim veniam...</p>',
        explanation: 'Generates structured HTML-ready paragraphs to drop straight into JSX, CMS templates, or email prototypes.',
      },
    ],
  },
  'remove-duplicate-lines': {
    deepDive: [
      'Deduplicating large multi-line datasets—such as email subscriber exports, sitemap URLs, IP blocklists, or keyword research exports—requires careful handling of whitespace and letter casing. Un-trimmed trailing spaces or mixed capitalization (`Example@site.com` vs `example@site.com`) frequently fool naive spreadsheet filters.',
      'Normalizing case and trimming leading/trailing spaces before hashing each line in a JavaScript `Set` preserves original ordering (`O(n)` linear time) while eliminating redundant rows accurately.',
    ],
    examples: [
      {
        title: 'Cleaning Keyword & Redirect Lists',
        input: 'https://example.com/blog\nhttps://example.com/tools\nhttps://example.com/blog ',
        output: 'https://example.com/blog\nhttps://example.com/tools (1 duplicate removed)',
        explanation: 'Trims trailing whitespace and removes the repeated URL while keeping the first occurrence intact.',
      },
    ],
  },
  'text-sorter': {
    deepDive: [
      'Standard lexicographical ASCII sorting places `"10"` before `"2"` because it compares character code points left to right rather than numeric magnitude. Switching between alphabetical, natural numeric, character-length, and randomized Fisher-Yates shuffle modes ensures lists behave predictably regardless of data type.',
      'Keeping CSS import blocks, JSON dictionary keys, glossary entries, and CSV rows deterministically sorted also minimizes noisy Git diffs across team pull requests.',
    ],
    examples: [
      {
        title: 'Sorting Mixed Numeric Values Properly',
        input: '100\n20\n3\n45',
        output: 'Numeric Ascending: 3, 20, 45, 100 (vs ASCII: 100, 20, 3, 45)',
        explanation: 'Numeric sorting evaluates quantitative value rather than comparing the leading digit characters.',
      },
    ],
  },
  'slug-generator': {
    deepDive: [
      'Search-friendly URL slugs balance human readability with strict RFC 3986 path safety. Diacritical marks and accented Unicode letters (such as `é`, `ü`, or `ñ`) are first decomposed via Unicode Normalization Form D (`NFD`) so base ASCII letters remain intact instead of disappearing or producing messy `%C3%A9` percent-encoding.',
      'Optionally stripping low-value English stop words (`the`, `and`, `for`, `of`) shortens deep blog URLs, keeps primary topic keywords prominent, and prevents long URLs from wrapping awkwardly in search snippets.',
    ],
    examples: [
      {
        title: 'Converting an Accented Headline to a Clean Slug',
        input: 'Café & Bistro Guide: 10 Best Espresso Tips in 2026!',
        output: 'cafe-bistro-guide-10-best-espresso-tips-2026 (stop words removed)',
        explanation: 'Normalizes accented characters, strips punctuation, lowercases text, and joins words with hyphens.',
      },
    ],
  },
  'find-and-replace': {
    deepDive: [
      'Batch find-and-replace operations span simple literal substitutions as well as regular expression pattern transformations with capture groups (`$1`, `$2`). Enabling case sensitivity avoids accidentally altering capitalized proper nouns or constants, while regex mode can rewrite CSV columns, strip HTML attributes, or standardize date formatting in a single pass.',
      'Because transformations run in browser memory, multi-thousand-line SQL dumps, log exports, and Markdown manuscripts update instantaneously without uploading confidential files.',
    ],
    examples: [
      {
        title: 'Rewriting Legacy HTTP Links to HTTPS',
        input: 'Find: http://web-tool-box.github.io  |  Replace: https://web-tool-box.github.io',
        output: 'All matching occurrences updated instantaneously across the entire document.',
        explanation: 'Replaces protocol prefixes across large HTML or Markdown blocks cleanly in one operation.',
      },
    ],
  },
  'markdown-previewer': {
    deepDive: [
      'Markdown (CommonMark and GitHub Flavored Markdown) decouples semantic document structure—headings, bullet lists, blockquotes, fenced code snippets, tables, and inline links—from visual CSS styling. Previewing rendered HTML beside raw syntax verifies heading hierarchy (`h1` through `h3`), link validity, and list nesting before committing `README.md` or CMS drafts.',
      'Exporting the compiled HTML directly lets technical writers transfer formatted documentation cleanly into newsletters, static site generators, and knowledge bases.',
    ],
    examples: [
      {
        title: 'README Feature Checklist to Semantic HTML',
        input: '## Setup\n- Run `npm install`\n- Start with **npm run dev**',
        output: '<h2>Setup</h2><ul><li>Run <code>npm install</code></li><li>Start with <strong>npm run dev</strong></li></ul>',
        explanation: 'Transforms clean plain-text Markdown markers into properly nested semantic HTML elements.',
      },
    ],
  },
  'text-to-speech': {
    deepDive: [
      'Modern browsers expose the W3C Web Speech API (`window.speechSynthesis`), granting direct access to operating-system neural and system voices (on Windows, macOS, iOS, and Android) without routing audio requests through paid cloud TTS endpoints.',
      'Adjusting playback rate (`0.5x` to `2.0x`) and pitch lets writers proofread drafts by ear—a proven editorial technique that catches run-on sentences, missing articles, and awkward phrasing missed during silent reading.',
    ],
    examples: [
      {
        title: 'Proofreading Draft Copy at 1.2x Pace',
        input: 'Rate: 1.2x • Pitch: 1.0 • Text: Four-paragraph product announcement',
        output: 'Spoken aloud locally using your OS voice engine with live Pause/Resume/Stop control.',
        explanation: 'Hearing cadence aloud quickly exposes repetitive phrasing and punctuation pauses.',
      },
    ],
  },

  // === IMAGE TOOLS (8) ===
  'image-compressor': {
    deepDive: [
      'Canvas-based image compression re-encodes decoded bitmap pixels through browser lossy codecs (`image/webp` or `image/jpeg`) at a controlled quality parameter between `0.1` and `1.0`. Dropping JPEG/WebP quality from 100% down to 80% routinely trims 60%–80% of file weight because human vision is far less sensitive to high-frequency chroma differences than luminance edges.',
      'Shrinking hero banners and product photos before publishing directly improves Google Core Web Vitals (especially Largest Contentful Paint) while reducing mobile data consumption.',
    ],
    examples: [
      {
        title: 'Blog Hero Banner Optimization',
        input: 'Original PNG/JPEG screenshot: 1.85 MB (2400×1350)',
        output: 'WebP @ 80% quality: ~190 KB (~89% smaller)',
        explanation: 'Retains sharp visual presentation while loading nearly 10x faster on mobile connections.',
      },
    ],
  },
  'image-resizer': {
    deepDive: [
      'Serving oversized 4000px camera files inside 600px web containers wastes bandwidth and GPU decoding memory. Resizing images proportionally with aspect-ratio lock prevents stretched faces or squashed product thumbnails while ensuring crisp rendering on standard and Retina displays.',
      'HTML5 Canvas bilinear/bicubic downsampling produces clean scaled dimensions matching social Open Graph (`1200×630`), Instagram square (`1080×1080`), and e-commerce gallery presets.',
    ],
    examples: [
      {
        title: 'Preparing an Open Graph Social Share Graphic',
        input: 'Original Photo: 3840×2160 (4K)',
        output: 'Resized Target: 1200×675 (or cropped to 1200×630)',
        explanation: 'Matches recommended X/Twitter and LinkedIn preview dimensions at a fraction of the 4K byte weight.',
      },
    ],
  },
  'image-cropper': {
    deepDive: [
      'Precise aspect-ratio cropping prepares photographs for strict layout slots: `1:1` squares for user avatars, `16:9` widescreen frames for video thumbnails, and `4:3` or freeform crops for tight screenshot callouts. Cropping out distracting edges before compression also lowers final byte weight.',
      'Canvas region extraction (`ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh)`) copies exact source coordinates cleanly without altering surrounding pixel sharpness.',
    ],
    examples: [
      {
        title: 'Profile Avatar Extraction',
        input: 'Wide group photo (1920×1080) → Aspect Ratio: 1:1',
        output: 'Centered 800×800 square portrait PNG/JPEG',
        explanation: 'Isolates the subject cleanly so circular CSS `rounded-full` avatars frame properly.',
      },
    ],
  },
  'image-format-converter': {
    deepDive: [
      'WebP outperforms legacy JPEG and PNG across almost every web metric by supporting both lossy compression and lossless alpha-channel transparency. Conversely, converting WebP screenshots back to PNG or JPEG ensures compatibility with older desktop software, print workflows, and legacy CMS uploaders that still reject `.webp`.',
      'Note that converting a transparent PNG into JPEG flattens transparent pixels onto a solid background because the JPEG baseline specification has no alpha channel.',
    ],
    examples: [
      {
        title: 'Modernizing Legacy PNG Assets to WebP',
        input: 'product-mockup.png (920 KB, transparent background)',
        output: 'product-mockup.webp (~210 KB, alpha transparency preserved)',
        explanation: 'Cuts asset payload by over 75% while keeping transparent edges intact for dark and light themes.',
      },
    ],
  },
  'image-to-base64': {
    deepDive: [
      'Base64 encodes binary image bytes into 64 printable ASCII characters (`A-Z`, `a-z`, `0-9`, `+`, `/`) prefixed by a MIME data URI (`data:image/png;base64,...`). Embedding small assets directly in HTML, CSS `url(...)`, or single-file JSON prevents separate network requests.',
      'Because Base64 expands binary data by ~33%, reserve inline data URIs for small icons, placeholder blur thumbnails, or self-contained HTML email templates rather than large photography.',
    ],
    examples: [
      {
        title: 'Inline CSS Background Icon',
        input: 'check-badge.png (640 bytes)',
        output: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...',
        explanation: 'Eliminates an extra HTTP request for a tiny UI icon while adding minimal text weight.',
      },
    ],
  },
  'color-picker-image': {
    deepDive: [
      'Sampling individual pixels from product photography, brand logos, or UI screenshots using `ctx.getImageData(x, y, 1, 1)` retrieves exact 8-bit Red, Green, and Blue channel values (`0–255`), which translate immediately into CSS HEX and HSL tokens.',
      'Building brand color palettes straight from hero photography ensures typography, buttons, and borders harmonize naturally with visual media.',
    ],
    examples: [
      {
        title: 'Extracting Brand Accent Color from a Logo',
        input: 'Click coordinate (120, 84) on uploaded logo PNG',
        output: 'HEX: #4F46E5 • RGB: rgb(79, 70, 229) • HSL: hsl(243, 75%, 59%)',
        explanation: 'Captures exact digital color coordinates without installing desktop eyedropper utilities.',
      },
    ],
  },
  'favicon-generator': {
    deepDive: [
      'Modern websites and Progressive Web Apps (PWAs) require multiple icon resolutions across platforms: `16×16` and `32×32` for desktop browser tabs, `180×180` for iOS Safari `apple-touch-icon`, and `512×512` for Android splash screens and `manifest.json`.',
      'Rendering rounded-square icons with high-contrast backgrounds and crisp glyphs ensures tab icons remain recognizable even when dozens of browser tabs are open.',
    ],
    examples: [
      {
        title: 'Generating Complete PWA & Browser Icon Set',
        input: 'Glyph: ⚡ • Background: #6366f1',
        output: 'Downloadable favicon-16x16.png, 32x32.png, 180x180.png, 512x512.png',
        explanation: 'Covers desktop tabs, Apple Home Screen bookmarks, and Android PWA manifest entries from one design.',
      },
    ],
  },
  'qr-code-generator': {
    deepDive: [
      'QR codes encode UTF-8 text, URLs, or standardized Wi-Fi credential strings (`WIFI:T:WPA;S:Network;P:Password;;`) inside an error-correcting 2D matrix with Reed-Solomon parity blocks. Higher contrast between foreground and background modules maximizes camera recognition speed in dim indoor lighting.',
      'Always test printed QR posters at their intended viewing distance and keep URLs concise (or tagged cleanly with UTM parameters) so matrix density stays coarse and easy for smartphone lenses to focus on.',
    ],
    examples: [
      {
        title: 'Guest Wi-Fi Auto-Join QR Code',
        input: 'SSID: Studio_Guest • Auth: WPA • Password: ********',
        output: 'High-contrast PNG QR encoding WIFI:T:WPA;S:Studio_Guest;P:...;;',
        explanation: 'Allows iOS and Android cameras to join the Wi-Fi network with a single tap—no manual typing.',
      },
    ],
  },

  // === PDF TOOLS (4) ===
  'pdf-merge': {
    deepDive: [
      'Merging PDFs structurally via `pdf-lib` copies individual page object dictionaries, font streams, and vector paths into a clean unified catalog without rasterizing text into blurry bitmaps. Selectable text, form typography, and embedded hyperlinks remain intact.',
      'Running the assembly locally inside browser TypedArrays guarantees that multi-document tax filings, signed leases, and HR onboarding packets never pass through third-party servers.',
    ],
    examples: [
      {
        title: 'Assembling a Complete Job Application Packet',
        input: 'cover-letter.pdf (1 page) + resume.pdf (2 pages) + portfolio.pdf (4 pages)',
        output: 'Combined 7-page searchable PDF ordered exactly as arranged',
        explanation: 'Produces one clean, recruiter-ready submission preserving vector sharpness on every page.',
      },
    ],
  },
  'pdf-split': {
    deepDive: [
      'Splitting a multi-page PDF copies only the selected page indices from the source document tree into a new standalone PDF binary. Because surrounding chapters, unused appendix graphics, and unrelated font subsets are omitted, extracted sub-documents are typically dramatically smaller than the original manual.',
      'Range syntax such as `1-3, 7, 10-12` lets you isolate signature pages or specific course readings in seconds.',
    ],
    examples: [
      {
        title: 'Extracting Signed Pages from a 40-Page Lease',
        input: '40-page agreement.pdf • Page Range: 1, 39-40',
        output: '3-page PDF containing cover page and final signature pages only',
        explanation: 'Lets you archive or forward executed signature pages without attaching the entire template.',
      },
    ],
  },
  'images-to-pdf': {
    deepDive: [
      'Converting scanned receipts, whiteboard photos, or design mockups into PDF embeds each JPEG or PNG frame inside cleanly sized PDF pages. Auto-orientation mode inspects each image\'s natural pixel aspect ratio so landscape spreadsheets and portrait receipts never get clipped or awkwardly rotated.',
      'For large multi-page photo albums, pre-compressing camera JPEGs keeps the resulting PDF crisp while easily fitting beneath strict email attachment quotas.',
    ],
    examples: [
      {
        title: 'Monthly Expense Receipt Compilation',
        input: '4 smartphone receipt photos (JPG/PNG) • Orientation: Auto',
        output: 'Single 4-page expense-report.pdf formatted cleanly for accounting portals',
        explanation: 'Replaces four separate image attachments with one chronological, easy-to-review PDF packet.',
      },
    ],
  },
  'pdf-compress': {
    deepDive: [
      'Many desktop PDF writers append incremental update histories, unreferenced embedded objects, and uncompressed cross-reference tables whenever a file is edited repeatedly. Re-serializing the document using PDF 1.5+ object stream compression (`useObjectStreams: true`) packs structural dictionaries tightly using Flate/Deflate compression while keeping every glyph, vector line, and hyperlink 100% lossless.',
      'Note that if a PDF consists predominantly of giant raw camera photographs, pre-optimizing the source images or recreating the PDF from compressed JPEGs yields additional savings.',
    ],
    examples: [
      {
        title: 'Optimizing Exported Document Streams',
        input: 'draft-proposal.pdf with incremental edit bloat (1.42 MB)',
        output: 'Re-serialized object-stream PDF with reduced structural overhead and intact vector text',
        explanation: 'Cleans orphaned PDF objects locally with zero watermarks or quality degradation.',
      },
    ],
  },

  // === MISC TOOLS (4) ===
  'roman-numeral-converter': {
    deepDive: [
      'Classical Roman numerals combine additive rules (`VI = 5 + 1 = 6`) with strict subtractive pairs (`IV = 4`, `IX = 9`, `XL = 40`, `XC = 90`, `CD = 400`, `CM = 900`) to avoid repeating any symbol four consecutive times. Subtractive rules allow only powers of ten (`I`, `X`, `C`) to precede the next two larger symbols.',
      'Validating bidirectional conversion catches non-standard forms like `IIII` or `IC` while helping students, designers, and historians decode copyright dates, book chapters, and architectural inscriptions accurately.',
    ],
    examples: [
      {
        title: 'Translating Modern & Historical Dates',
        input: '1999  ↔  MCMXCIX  |  2026  ↔  MMXXVI',
        output: 'M (1000) + CM (900) + XC (90) + IX (9) = 1999',
        explanation: 'Demonstrates how thousands, hundreds, tens, and ones each apply subtractive pairs independently.',
      },
    ],
  },
  'number-to-words': {
    deepDive: [
      'Converting digits into unambiguous English prose prevents fraud and transcription errors on bank checks, legal contracts, and purchase invoices. While Western International grouping steps by powers of `1,000` (Thousand, Million, Billion), South Asian accounting relies on `100,000` (Lakh) and `10,000,000` (Crore) groupings.',
      'Always hyphenate compound tens from twenty-one through ninety-nine and verify capitalization conventions when printing formal financial instruments.',
    ],
    examples: [
      {
        title: 'Formal Invoice & Check Amount Spelling',
        input: '2450',
        output: 'Two Thousand Four Hundred and Fifty',
        explanation: 'Instantly generates properly punctuated English wording ready to copy onto checks or agreements.',
      },
    ],
  },
  'emoji-picker': {
    deepDive: [
      'Modern emojis are standardized Unicode code points governed by the Unicode Consortium rather than proprietary image files. Because each platform renders the same underlying code point (such as `U+1F680` for 🚀) using Apple, Google, or Windows system fonts, copied emojis paste seamlessly across Slack, GitHub, Notion, email clients, and HTML documents.',
      'Using keyword search and a multi-emoji composer tray lets desktop users assemble reactions and documentation icons far faster than navigating nested OS emoji popups.',
    ],
    examples: [
      {
        title: 'Assembling Release Note Icons',
        input: 'Search: "rocket" + "sparkles" + "bug"',
        output: '🚀✨🐛 (copied via composer tray)',
        explanation: 'Quickly locates semantic Unicode glyphs for changelog headings and social announcements.',
      },
    ],
  },
  'typing-speed-test': {
    deepDive: [
      'Standardized typing speed benchmarks treat every five characters—including spaces and punctuation—as one canonical "word", enabling fair comparisons across passages with short or long vocabulary. Tracking raw speed alongside accuracy highlights whether errors are slowing down net throughput.',
      'Practicing both natural prose and syntax-heavy code passages strengthens finger reach toward punctuation keys (`:`, `;`, `(`, `)`, `{`, `}`), which software engineers rely on heavily.',
    ],
    examples: [
      {
        title: 'Interpreting Net WPM & Accuracy',
        input: '300 characters typed in 60 seconds with 98% accuracy',
        output: '60 WPM (300 / 5 = 60 words per minute)',
        explanation: 'Exceeding 60 WPM with >= 97% accuracy puts your speed comfortably above the ~40 WPM general average.',
      },
    ],
  },
};
