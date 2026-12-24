import { ToolEnrichment } from './enrichment-part1';

export const ENRICHMENT_PART_2: Record<string, ToolEnrichment> = {
  // === DEVELOPER TOOLS (15) ===
  'json-formatter': {
    deepDive: [
      'JSON (RFC 8259) enforces stricter grammar than JavaScript object literals: keys must be double-quoted, trailing commas are illegal, and inline comments are prohibited. When `JSON.parse()` rejects a payload, inspecting line and column coordinates exposes missing commas, unescaped control characters, or stray HTML error pages hiding behind API endpoints.',
      'Toggling between 2-space, 4-space, and minified whitespace formats serves both sides of development: indented trees clarify deep API schemas during debugging, while minified JSON minimizes localStorage footprint and network payloads.',
    ],
    examples: [
      {
        title: 'Beautifying & Validating a Compact Webhook Payload',
        input: '{"event":"invoice.paid","amount":4900,"currency":"USD","paid":true}',
        output: '{\n  "event": "invoice.paid",\n  "amount": 4900,\n  "currency": "USD",\n  "paid": true\n}',
        explanation: 'Expands compact wire JSON into readable key-value lines while verifying strict RFC 8259 compliance.',
      },
    ],
  },
  'json-to-csv': {
    deepDive: [
      'Translating hierarchical JSON arrays into flat rectangular CSV tables requires collecting the union of all object keys across rows and flattening nested sub-objects with dot notation (such as `customer.address.zip`). Values containing commas, double quotes, or embedded newlines must be properly RFC 4180 quote-escaped (`""`) so Excel and Google Sheets never split columns mid-field.',
      'In the reverse direction (CSV to JSON), type-aware parsing converts spreadsheet columns cleanly back into structured JSON objects ready for database seeding or frontend mocking.',
    ],
    examples: [
      {
        title: 'Flattening Nested User Records to CSV',
        input: '[{"id":1,"user":{"name":"Asha","plan":"Pro"}}]',
        output: 'id,user.name,user.plan\n1,Asha,Pro',
        explanation: 'Flattens nested properties automatically into spreadsheet-ready header columns.',
      },
    ],
  },
  'json-to-yaml': {
    deepDive: [
      'JSON is a strict subset of YAML 1.2, meaning every valid JSON document can be represented cleanly in YAML—where braces and quotes give way to indentation and readable multi-line blocks. DevOps engineers frequently prototype Kubernetes deployments, GitHub Actions, or OpenAPI schemas in JSON and convert them into YAML for readable version control.',
      'Converting YAML back into JSON is equally valuable because it validates indentation alignment, exposes accidental tab characters (illegal in YAML), and prepares manifests for `jq` or JSON Schema tools.',
    ],
    examples: [
      {
        title: 'API Config JSON to YAML Manifest',
        input: '{"service":"api","replicas":3,"ports":[80,443]}',
        output: 'service: api\nreplicas: 3\nports:\n  - 80\n  - 443',
        explanation: 'Transforms bracketed JSON syntax into clean indentation-driven YAML via js-yaml.',
      },
    ],
  },
  'base64-encoder-decoder': {
    deepDive: [
      'Base64 represents arbitrary 8-bit binary data using 64 safe ASCII printable characters (`A–Z`, `a–z`, `0–9`, `+`, `/`) plus `=` padding—making it essential for HTTP Basic Authentication headers, email MIME attachments, and embedding small payloads inside JSON.',
      'Standard JavaScript `btoa()` throws an exception on non-Latin Unicode characters like emojis or accented letters (`é`). Encoding strings through UTF-8 (`TextEncoder` / `encodeURIComponent`) before Base64 conversion ensures international text encodes and decodes losslessly.',
    ],
    examples: [
      {
        title: 'UTF-8 Safe HTTP Basic Auth Credential Encoding',
        input: 'client_id:secret_key_2026',
        output: 'Y2xpZW50X2lkOnNlY3JldF9rZXlfMjAyNg==',
        explanation: 'Produces the exact Base64 token placed after "Authorization: Basic " in REST requests.',
      },
    ],
  },
  'url-encoder-decoder': {
    deepDive: [
      'Percent-encoding (RFC 3986) escapes reserved URI delimiters (`?`, `&`, `=`, `#`, `/`, spaces) as `%XX` hexadecimal byte sequences so query string values never break URL routing or truncate parameters at `&` boundaries.',
      'Knowing when to choose `encodeURIComponent` vs. `encodeURI` is vital: `encodeURIComponent` escapes everything needed inside a single query parameter value (including `:` and `/`), whereas `encodeURI` preserves full URL structure like `https://` and path slashes.',
    ],
    examples: [
      {
        title: 'Escaping a Redirect Callback Query Parameter',
        input: 'https://web-tool-box.github.io/tools/json-formatter/?mode=pretty&tab=2',
        output: 'https%3A%2F%2Fweb-tool-box.github.io%2Ftools%2Fjson-formatter%2F%3Fmode%3Dpretty%26tab%3D2',
        explanation: 'Prevents the nested `?` and `&` characters from colliding with the outer URL query string.',
      },
    ],
  },
  'html-css-js-minifier': {
    deepDive: [
      'Minification strips HTML comments, redundant whitespace, CSS spacing around colons and braces, and non-essential line breaks to reduce transfer bytes and accelerate browser parsing. On stylesheet-heavy landing pages, clean CSS minification commonly trims 15%–30% before gzip compression.',
      'Conversely, beautifying compressed third-party snippets restores indentation and line breaks so frontend engineers can audit layout rules or debug injected HTML templates cleanly.',
    ],
    examples: [
      {
        title: 'Compacting Production CSS Rules',
        input: '.card {\n  padding: 16px;\n  border-radius: 12px;\n}',
        output: '.card{padding:16px;border-radius:12px;}',
        explanation: 'Removes superfluous newlines and indentation while keeping browser cascade behavior identical.',
      },
    ],
  },
  'regex-tester': {
    deepDive: [
      'Regular expressions follow ECMAScript NFA engine rules inside your browser, supporting character classes (`\\d`, `\\w`, `\\s`), quantifiers (`+`, `*`, `?`, `{m,n}`), non-capturing groups (`(?:...)`), lookaheads (`(?=...)`), and flags (`g` global, `i` ignore case, `m` multiline).',
      'Always test edge-case strings—empty strings, trailing newlines, and unexpected punctuation—because unanchored patterns (`/\\d{4}/`) match substrings inside longer values unless wrapped with `^` and `$` anchors.',
    ],
    examples: [
      {
        title: 'Extracting Semantic Version Tags with Global Flag',
        input: 'Pattern: v(\\d+\\.\\d+\\.\\d+) (g)  |  Text: Released v1.4.2 and patched v1.4.3',
        output: '2 matches found: "v1.4.2", "v1.4.3"',
        explanation: 'Highlights every matching substring live alongside exact capture group values.',
      },
    ],
  },
  'jwt-decoder': {
    deepDive: [
      'JSON Web Tokens (RFC 7519) split metadata, identity claims, and cryptographic verification into three Base64URL segments (`header.payload.signature`). Because Base64URL is an encoding rather than encryption, any party holding a JWS token can read `sub`, `email`, `role`, `iat`, and `exp` claims immediately.',
      'Inspecting the numeric Unix `exp` timestamp against current local UTC time instantly tells backend and frontend developers whether a 401 Unauthorized API error stems from an expired session token.',
    ],
    examples: [
      {
        title: 'Checking Token Algorithm & Expiration Claims',
        input: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwicm9sZSI6ImFkbWluIn0.sig',
        output: 'Header: {"alg":"HS256","typ":"JWT"} | Payload: {"sub":"1234567890","role":"admin"}',
        explanation: 'Decodes Base64URL header and payload JSON locally without sending live bearer tokens to any server.',
      },
    ],
  },
  'uuid-generator': {
    deepDive: [
      'Version 4 UUIDs (RFC 4122) pack 122 cryptographically random bits (with fixed version `4` and variant `10xx` bits) into a 36-character hyphenated hexadecimal identifier (`8-4-4-4-12`). With `2^122` (~`5.3 × 10^36`) possibilities, the probability of a random collision is astronomically negligible even across billions of distributed database rows.',
      'Generating UUIDs via `crypto.randomUUID()` or `crypto.getRandomValues()` guarantees uniform entropy rather than predictable `Math.random()` pseudo-randomness.',
    ],
    examples: [
      {
        title: 'Generating RFC 4122 v4 Primary Keys',
        input: 'Count: 1 • Format: Standard Lowercase Hyphenated',
        output: '550e8400-e29b-41d4-a716-446655440000 (example v4 structure)',
        explanation: 'Notice the 13th hex digit is always "4" (version 4) and the 17th digit is 8, 9, a, or b (RFC variant).',
      },
    ],
  },
  'hash-generator': {
    deepDive: [
      'Cryptographic message digests transform inputs of any size into fixed-width hexadecimal fingerprints—256 bits (64 hex characters) for SHA-256 and 512 bits (128 hex characters) for SHA-512. Using the browser\'s native `window.crypto.subtle.digest` computes hardware-accelerated SHA digests accurately.',
      'While legacy MD5 (32 hex chars) remains handy for quick non-security cache keys or legacy checksums, always rely on SHA-256 or SHA-512 whenever collision resistance and tamper detection matter.',
    ],
    examples: [
      {
        title: 'Computing SHA-256 Checksum of a String',
        input: 'hello',
        output: 'SHA-256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
        explanation: 'Produces the exact deterministic NIST FIPS 180-4 digest verifiable across Linux `sha256sum` and OpenSSL.',
      },
    ],
  },
  'timestamp-converter': {
    deepDive: [
      'Unix Epoch time counts elapsed seconds since `00:00:00 UTC on 1 January 1970` (ignoring leap seconds). However, APIs differ in unit precision: backend languages like Go, Python, and PostgreSQL commonly emit 10-digit seconds (`1700000000`), whereas JavaScript `Date.now()`, Java, and cloud telemetry pipelines emit 13-digit milliseconds (`1700000000000`).',
      'Mistaking milliseconds for seconds places dates around the year 55,000 AD—auto-detecting digit length and displaying both UTC ISO-8601 and local human timestamps prevents subtle timezone bugs.',
    ],
    examples: [
      {
        title: 'Converting 10-Digit Unix Seconds to ISO-8601 UTC',
        input: '1700000000',
        output: 'UTC: 2023-11-14T22:13:20.000Z',
        explanation: 'Automatically interprets 10 digits as seconds and renders exact UTC alongside your browser\'s local time zone.',
      },
    ],
  },
  'cron-expression-explainer': {
    deepDive: [
      'Standard 5-field POSIX cron expressions schedule recurring jobs using five columns: `Minute (0–59)`, `Hour (0–23)`, `Day of Month (1–31)`, `Month (1–12)`, and `Day of Week (0–6, Sunday=0)`. Operators combine wildcards (`*`), step intervals (`*/15`), inclusive ranges (`1-5` for Monday–Friday), and comma lists (`0,30`).',
      'One classic production gotcha occurs when *both* Day-of-Month and Day-of-Week are non-wildcard: standard cron triggers when **either** matches (logical OR), not both (AND). Previewing the next 5 actual scheduled execution times catches scheduling surprises before deploying.',
    ],
    examples: [
      {
        title: 'Business Hours Weekday Schedule',
        input: '0 9 * * 1-5',
        output: 'Runs at minute 0, at hour 9:00, on Mon-Fri + Next 5 upcoming local timestamps',
        explanation: 'Executes every Monday through Friday at 9:00 AM local scheduler time.',
      },
    ],
  },
  'color-converter': {
    deepDive: [
      'Screens mix red, green, and blue subpixels additively (`0–255` per channel in sRGB), written either as 6-digit hexadecimal `#RRGGBB` or `rgb(R, G, B)`. Yet HSL (`Hue 0–360°, Saturation 0–100%, Lightness 0–100%`) aligns far better with human perception when building cohesive CSS design tokens.',
      'Keeping Hue and Saturation steady while stepping Lightness lets UI developers derive accessible button hover states, subtle tinted surfaces, and high-contrast text pairs systematically.',
    ],
    examples: [
      {
        title: 'Translating Brand Indigo Across CSS Color Spaces',
        input: '#4F46E5',
        output: 'RGB: rgb(79, 70, 229)  |  HSL: hsl(243, 75%, 59%)',
        explanation: 'Lets you tweak HSL lightness for a lighter hover tint and copy the matching HEX or RGB token.',
      },
    ],
  },
  'css-gradient-generator': {
    deepDive: [
      'CSS `linear-gradient(angle, color1 stop1%, color2 stop2%)` and `radial-gradient()` render crisp resolution-independent backgrounds purely in the browser GPU compositor with zero external image bytes. Choosing stops within adjacent hue angles (for example indigo → violet → magenta) avoids muddy gray transition bands.',
      'Exporting ready-to-paste `background:` CSS declarations speeds up hero sections, cards, and button accents across Tailwind, plain CSS, and React inline styles.',
    ],
    examples: [
      {
        title: '135° Diagonal Brand Hero Gradient',
        input: 'Angle: 135deg • Start: #4F46E5 (0%) • End: #9333EA (100%)',
        output: 'background: linear-gradient(135deg, #4F46E5 0%, #9333EA 100%);',
        explanation: 'Generates cross-browser standard CSS ready for stylesheets or Tailwind arbitrary backgrounds.',
      },
    ],
  },
  'box-shadow-generator': {
    deepDive: [
      'CSS `box-shadow` accepts `[inset] offset-x offset-y blur-radius spread-radius color`. Positive vertical offsets paired with large soft blur radii and low-opacity slate/black alpha values (`rgba(15, 23, 42, 0.12)`) simulate overhead ambient lighting far more naturally than opaque gray shadows.',
      'Using negative spread radii (e.g. `-4px`) tightens the shadow footprint beneath cards so elevation looks crisp rather than murky on white backgrounds.',
    ],
    examples: [
      {
        title: 'Clean Floating SaaS Card Elevation',
        input: 'X: 0px • Y: 12px • Blur: 28px • Spread: -6px • Opacity: 15%',
        output: 'box-shadow: 0px 12px 28px -6px rgba(0, 0, 0, 0.15);',
        explanation: 'Creates subtle depth beneath white cards without bleeding dark haze onto neighboring elements.',
      },
    ],
  },

  // === CALCULATORS (11) ===
  'emi-calculator': {
    deepDive: [
      'Reducing-balance EMI loans keep your monthly payment fixed while continuously recalculating interest against the shrinking unpaid principal balance: `E = P × r × (1+r)^n / ((1+r)^n - 1)`, where `r` is the monthly rate (`annual% / 1200`).',
      'Inspecting the year-by-year amortization table reveals why prepayments made during the first third of a mortgage yield disproportionate savings—reducing principal early cuts off years of compounding interest.',
    ],
    examples: [
      {
        title: '$100,000 Loan at 8.5% Annual Rate Over 5 Years',
        input: 'Principal: $100,000 • Rate: 8.5% p.a. • Tenure: 5 Years (60 months)',
        output: 'Monthly EMI: $2,052 • Total Interest: $23,099 • Total Payment: $123,099',
        explanation: 'Illustrates total borrowing cost and yearly principal-vs-interest repayment trajectory.',
      },
    ],
  },
  'sip-calculator': {
    deepDive: [
      'Systematic Investment Plans compound each monthly contribution separately across its remaining time horizon, modeled by the future value of an annuity-due series: `M = P × [((1+i)^n - 1) / i] × (1+i)`. Consistent monthly investing smooths out market volatility via dollar-cost averaging.',
      'Even modest monthly deposits grow substantially over 15–25 years because compounding accelerates exponentially once accumulated returns begin earning returns of their own.',
    ],
    examples: [
      {
        title: '10-Year Monthly Equity Index Projection',
        input: 'Monthly SIP: $500 • Expected Annual Return: 12% • Horizon: 10 Years',
        output: 'Total Invested: $60,000 • Estimated Gains: $56,170 • Maturity Value: $116,170',
        explanation: 'Nearly doubles invested capital over a decade through disciplined monthly compounding.',
      },
    ],
  },
  'compound-interest-calculator': {
    deepDive: [
      'Compound interest is governed by `A = P × (1 + r/n)^(n×t)`, where `n` is the number of compounding intervals per year (`365` daily, `12` monthly, `4` quarterly, `1` annually). More frequent compounding raises the Effective Annual Yield (APY) above the nominal APR.',
      'Comparing annual versus monthly or daily compounding helps savers evaluate high-yield certificates of deposit (CDs), treasury savings, and fixed deposits accurately.',
    ],
    examples: [
      {
        title: 'Annual vs. Monthly Compounding on $10,000 at 8% for 5 Years',
        input: 'Principal: $10,000 • Rate: 8% • Term: 5 Years',
        output: 'Annual: $14,693 vs. Monthly: $14,898 (+$205 extra yield)',
        explanation: 'Shows how more frequent interest capitalization slightly increases effective cumulative growth.',
      },
    ],
  },
  'gst-calculator': {
    deepDive: [
      'Indirect consumption taxes like GST and VAT work in two directions: **Exclusive (Add Tax)** multiplies a net base price by `(1 + rate/100)`, while **Inclusive (Extract Tax)** divides a tax-included retail MRP by `(1 + rate/100)` to uncover the original net value and exact tax component.',
      'In India, intra-state GST invoices split the calculated GST equally into Central GST (CGST = rate/2) and State GST (SGST = rate/2), which accounting teams must itemize separately.',
    ],
    examples: [
      {
        title: 'Extracting 18% GST from a $1,180 Tax-Inclusive Invoice',
        input: 'Amount: $1,180 • Tax Slab: 18% • Mode: GST Inclusive',
        output: 'Net Base Price: $1,000 • Total GST: $180 (CGST $90 + SGST $90)',
        explanation: 'Avoids the classic mistake of multiplying $1,180 × 18% ($212.40), which overstates embedded tax.',
      },
    ],
  },
  'percentage-calculator': {
    deepDive: [
      'Percentage calculations fall into three everyday patterns: finding `X%` of `Y` (discounts and tips), expressing `X` as a percentage of `Y` (exam scores and completion rates), and measuring percentage increase or decrease (`(New - Old) / Old × 100`) for revenue, inflation, and pricing comparisons.',
      'Keeping percentage change direction clear matters: a 50% drop from 100 to 50 requires a 100% increase—not 50%—to return to 100.',
    ],
    examples: [
      {
        title: 'Measuring Price Increase vs. Discount Proportion',
        input: 'Old Price: 80 → New Price: 100',
        output: '+25% Increase ((100 - 80) / 80 × 100)',
        explanation: 'Calculates relative change accurately against the original baseline value.',
      },
    ],
  },
  'age-calculator': {
    deepDive: [
      'Calendar age calculation cannot simply divide elapsed days by `365` because months vary between 28, 29, 30, and 31 days and leap years occur every four years (with century exceptions divisible by 400). Exact chronological age counts completed calendar years, remaining full months, and residual days accurately.',
      'Knowing total lived days, total weeks, and exact countdown to your next birthday helps with HR onboarding forms, school age-cutoff verification, and milestone planning.',
    ],
    examples: [
      {
        title: 'Exact Chronological Breakdown',
        input: 'Date of Birth: 1998-06-15 • Target Date: 2026-12-24',
        output: '28 Years, 6 Months, 9 Days (with total months, weeks, and days)',
        explanation: 'Accounts accurately for leap years (2000, 2004, ..., 2024) and month lengths.',
      },
    ],
  },
  'bmi-calculator': {
    deepDive: [
      'Body Mass Index uses Quetelet\'s anthropometric formula: `BMI = weight(kg) / height(m)^2` (or `703 × weight(lb) / height(in)^2` in Imperial units). World Health Organization adult thresholds categorize `< 18.5` as Underweight, `18.5–24.9` as Normal weight, `25.0–29.9` as Overweight, and `≥ 30` as Obese.',
      'Because BMI ignores muscle-to-fat ratio, athletes with dense lean muscle mass may register higher BMI despite low body fat—always treat BMI as a broad screening indicator rather than a standalone medical diagnosis.',
    ],
    examples: [
      {
        title: 'Metric BMI Calculation',
        input: 'Weight: 70 kg • Height: 175 cm (1.75 m)',
        output: 'BMI: 22.9 (Normal Weight Range: 18.5 – 24.9)',
        explanation: '70 / (1.75 × 1.75) = 22.86, indicating a healthy weight range for the given stature.',
      },
    ],
  },
  'date-difference-calculator': {
    deepDive: [
      'Computing exact intervals between two dates handles variable month lengths and leap years transparently. Expressing the span simultaneously in calendar breakdown (`Years, Months, Days`) as well as absolute counts (Total Days and Total Weeks) serves both HR/legal contracts and project sprint timelines.',
      'Always double-check whether deadline clauses count dates inclusively or exclusively depending on contract jurisdiction.',
    ],
    examples: [
      {
        title: 'Project Milestone Duration',
        input: 'Start: 2026-01-01 • End: 2026-12-31',
        output: '364 Days (52 Weeks) / 11 Months, 30 Days',
        explanation: 'Measures exact day span across the full 2026 calendar year.',
      },
    ],
  },
  'unit-converter': {
    deepDive: [
      'Accurate unit conversion prevents costly engineering and culinary mistakes by applying exact international SI conversion constants (for instance, `1 inch = 2.54 cm` exact, `1 lb = 0.45359237 kg`, and `°F = °C × 9/5 + 32`).',
      'Unlike simple linear scaling for Length, Weight, and Data Storage (binary/SI scales), Temperature conversion requires an offset adjustment (`+32` or `+273.15` Kelvin) because zero points differ across Celsius, Fahrenheit, and Kelvin.',
    ],
    examples: [
      {
        title: 'Engineering & Temperature Conversions',
        input: '100 Kilometers  |  25 °C',
        output: '62.1371 Miles  |  77 °F (298.15 K)',
        explanation: 'Applies exact international conversion constants across linear and affine scales.',
      },
    ],
  },
  'currency-formatter': {
    deepDive: [
      'Formatting monetary figures properly varies substantially by locale: US/UK English groups every three digits with commas (`1,234,567.89`), Continental European locales swap commas and periods (`1.234.567,89 €`), Japanese Yen omits fractional decimals, and the Indian numbering system groups after the first three digits in twos (`₹12,34,567.89` for Lakhs and Crores).',
      'Using the browser\'s standardized `Intl.NumberFormat` ICU engine guarantees locale-accurate currency symbols, grouping separators, and decimal precision for invoices and frontend UI tables.',
    ],
    examples: [
      {
        title: 'Multi-Region Invoice Formatting',
        input: '1234567.89',
        output: 'USD: $1,234,567.89 | EUR: 1.234.567,89 € | INR: ₹12,34,567.89 | Compact: 1.2M',
        explanation: 'Shows exact regional digit grouping and symbol placement side by side.',
      },
    ],
  },
  'tip-calculator': {
    deepDive: [
      'Group bill splitting avoids awkward mental math at dinner tables by adding the chosen gratuity percentage cleanly before dividing the grand total evenly across guests. Calculating tip on the pre-tax subtotal versus tax-included total is easy to adjust by sliding the tip percentage.',
      'Viewing Tip Amount, Total Payable, and Per-Person Share separately lets one diner cover the tab while everyone transfers their exact share instantly.',
    ],
    examples: [
      {
        title: 'Splitting a $120 Dinner Bill Among 4 Friends with 18% Tip',
        input: 'Bill: $120.00 • Tip: 18% • Split: 4 People',
        output: 'Tip: $21.60 • Total: $141.60 • Per Person: $35.40',
        explanation: 'Eliminates rounding guesswork when settling shared restaurant checks.',
      },
    ],
  },

  // === GENERATORS & UTILITIES (8) ===
  'password-generator': {
    deepDive: [
      'Browser `Math.random()` is a non-cryptographic PRNG whose internal state can be predictable. Generating credentials exclusively via `window.crypto.getRandomValues()` draws hardware-seeded cryptographic randomness from the operating system entropy pool.',
      'Length dominates crack resistance: jumping from an 8-character password to a 16-character mixed-character password multiplies brute-force combinations by over `10^15`, shifting crack estimates from hours to centuries.',
    ],
    examples: [
      {
        title: 'High-Entropy 16-Character Admin Credential',
        input: 'Length: 16 • Uppercase + Lowercase + Numbers + Symbols',
        output: 'Example structure: K9#vP2!mX7$qL4@z (~104 bits of entropy)',
        explanation: 'Generated strictly in local RAM with zero network logging or server storage.',
      },
    ],
  },
  'random-number-picker': {
    deepDive: [
      'Fair giveaways, classroom picks, and QA random sampling require uniform distribution across `[min, max]` without bias. Drawing 32-bit unsigned integers from `window.crypto.getRandomValues(new Uint32Array(1))` ensures unpredictable outcomes for contests, raffles, and random group assignments.',
      'Switching to List Mode accepts newline-separated participant names or tasks and selects one winner instantaneously without duplicating entries into third-party survey tools.',
    ],
    examples: [
      {
        title: 'Selecting a Raffle Winner from 5 Participants',
        input: 'Mode: Pick from List → Alice, Bob, Charlie, Diana, Edward',
        output: '1 cryptographically sampled winner per click',
        explanation: 'Provides transparent, repeatable selection directly on screen during live sessions.',
      },
    ],
  },
  'stopwatch-timer': {
    deepDive: [
      'Naive `setInterval(fn, 1000)` timers drift whenever a browser throttles background tabs or garbage collection pauses execution. Anchoring elapsed time to monotonic high-precision timestamps (`Date.now()` / `performance.now()`) preserves millisecond stopwatch accuracy and lap splits reliably.',
      'Using Countdown Timer mode supports focused Pomodoro sprints (25 min), standup timeboxing (15 min), and kitchen or workout intervals cleanly inside a single browser tab.',
    ],
    examples: [
      {
        title: 'Recording Interval Lap Splits',
        input: 'Mode: Stopwatch → Start → Record Lap at 00:15.42 and 00:32.10',
        output: 'Precise centisecond display with ordered lap history log',
        explanation: 'Tracks split intervals cleanly for presentations, coding sprints, and athletic drills.',
      },
    ],
  },
  'qr-code-scanner': {
    deepDive: [
      'QR code pixel decoding works entirely on the client by drawing uploaded PNG, JPEG, or WebP files onto an HTML5 `<canvas>`, extracting the raw RGBA pixel array (`ctx.getImageData`), and running finder-pattern alignment and Reed-Solomon error correction through `jsQR`—with automatic native `BarcodeDetector` fallback for angled or dense codes.',
      'Decoding QR images locally before opening unknown links protects you from malicious redirects while letting you inspect encoded Wi-Fi passwords, vCards, or tracking parameters safely.',
    ],
    examples: [
      {
        title: 'Inspecting an Encoded URL Safely Before Visiting',
        input: 'Upload QR PNG or click "Test with Sample QR Image"',
        output: 'Decoded text: https://web-tool-box.github.io/tools/qr-code-scanner/',
        explanation: 'Reveals the full destination string locally so you can verify domain safety prior to clicking.',
      },
    ],
  },
  'meta-tag-generator': {
    deepDive: [
      'Search engines rely on `<title>`, `<meta name="description">`, and `<meta name="robots">` tags inside `<head>` to understand page relevance and render search snippets, while social networks read Open Graph (`og:*`) and Twitter Card tags to assemble link preview cards.',
      'Monitoring exact character counters (`≤ 60` for titles, `≤ 155` for descriptions) while authoring prevents Google from truncating important keywords mid-sentence with ellipses (`...`).',
    ],
    examples: [
      {
        title: 'Generating Complete SEO & Social Head Tags',
        input: 'Title: "Free JSON Formatter" • Description: "Format & validate JSON privately..."',
        output: '<title>...</title>\n<meta name="description" ... />\n<meta property="og:title" ... />',
        explanation: 'Outputs validated HTML ready to copy straight into static HTML or Next.js layouts.',
      },
    ],
  },
  'open-graph-preview': {
    deepDive: [
      'Even well-structured meta tags frequently look cramped or get truncated differently on Google SERPs versus X/Twitter and Facebook/LinkedIn feeds. Google truncates titles by pixel width (~580px) and lines of description, whereas social cards highlight large `1200×630` hero graphics paired with bold single-line titles.',
      'Previewing all three platform layouts side by side catches overly long headlines and vague descriptions prior to launching marketing campaigns.',
    ],
    examples: [
      {
        title: 'Comparing Google Snippet vs. LinkedIn Social Card',
        input: 'Title (34 chars) + Description (98 chars) + Destination URL',
        output: 'Live Google SERP card + Twitter/Facebook 1200×630 preview card',
        explanation: 'Confirms headlines stay untruncated across search engines and social share feeds.',
      },
    ],
  },
  'robots-txt-generator': {
    deepDive: [
      'Placed at the exact root (`/robots.txt`), the Robots Exclusion Standard guides well-behaved crawlers (`Googlebot`, `Bingbot`, and AI scrapers like `GPTBot`, `ClaudeBot`, and `CCBot`) on which subdirectories should not be crawled. Always pair `Disallow` directives with an explicit `Sitemap:` pointer to accelerate discovery of canonical URLs.',
      'Remember that `robots.txt` controls **crawling**, not security—never list confidential file paths you expect to keep secret in `robots.txt`, and never block `/_next/` or CSS/JS assets that search engines need to render your pages.',
    ],
    examples: [
      {
        title: 'Allowing Search Crawlers While Blocking Admin & AI Scrapers',
        input: 'Disallow: /admin/, /private/ • Block AI Crawlers: Checked • Sitemap URL included',
        output: 'Valid multi-section robots.txt with User-agent: *, GPTBot, ClaudeBot, CCBot, and Sitemap',
        explanation: 'Ready to save straight to `/public/robots.txt` on static or Next.js sites.',
      },
    ],
  },
  'utm-link-builder': {
    deepDive: [
      'Urchin Tracking Module (UTM) query parameters allow Google Analytics 4 (GA4) and privacy-first analytics tools to attribute traffic accurately across newsletters, paid search, social bios, and QR posters. Standard tags include `utm_source` (origin platform), `utm_medium` (channel type like `cpc` or `email`), `utm_campaign` (initiative name), plus optional `utm_term` and `utm_content`.',
      'Keeping UTM values strictly lowercase and underscore/hyphen-delimited prevents fragmented analytics rows caused by inconsistent casing (`Twitter` vs `twitter`).',
    ],
    examples: [
      {
        title: 'Tagging a Spring Launch Newsletter CTA',
        input: 'URL: https://web-tool-box.github.io/tools/json-formatter/ • Source: newsletter • Medium: email',
        output: 'https://web-tool-box.github.io/tools/json-formatter/?utm_source=newsletter&utm_medium=email...',
        explanation: 'Automatically percent-encodes parameters cleanly so links never break in email clients.',
      },
    ],
  },
};
