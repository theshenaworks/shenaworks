# Shena Works Limited — Post-Launch Setup & Meru #1 Local SEO Guide

**Domain:** `https://www.shenaworksltd.com`  
**Target Market:** Meru County & the Mount Kenya region (Makutano, Meru Town, Nkubu, Maua, Timau, Nanyuki, Chuka, Isiolo, Embu), plus Kenya by arrangement  
**Primary Goal:** Rank #1 on Google Search and Google Maps for Meru construction, cabro paving, roadworks, and heavy plant hire, and convert visitors into phone calls, WhatsApp messages, and website quote requests.

Complete the sections below **in order** once the site is deployed to production.

---

## Phase A — Production Infrastructure & Email (Day 1)

### 1. Cloudflare DNS, R2 Media & Turnstile
1. **Cloudflare DNS (`shenaworksltd.com`):**
   - Point `@` and `www` to Vercel (follow Vercel Domain DNS instructions: `CNAME www -> cname.vercel-dns.com` and `A @ -> 76.76.21.21` or Vercel's assigned IP).
   - Enable Cloudflare **Always Use HTTPS** and **Auto Minify / Brotli**.
2. **Cloudflare R2 Buckets:**
   - Create `shena-media-public` → connect custom domain `media.shenaworksltd.com` → set public read cache header `Cache-Control: public, max-age=31536000, immutable`.
   - Create `shena-enquiries-private` (private — no public URL; used for client BoQs/drawings attached to quotes).
   - Create `shena-backups-private` (private — used by `.github/workflows/backup-db.yml` nightly NeonDB encrypted dumps).
   - Generate an R2 API token scoped to these 3 buckets and save `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT`, `R2_PUBLIC_BUCKET`, `R2_PRIVATE_BUCKET`, and `NEXT_PUBLIC_MEDIA_URL=https://media.shenaworksltd.com` in Vercel.
3. **Cloudflare Turnstile (Anti-Spam on Live Forms):**
   - In Cloudflare Dashboard → **Turnstile** → **Add widget**.
   - Hostnames: `shenaworksltd.com`, `www.shenaworksltd.com` (and your Vercel preview domain if desired).
   - Widget Mode: **Managed** (invisible/non-intrusive for genuine Kenyan visitors).
   - Copy **Site Key** → `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and **Secret Key** → `TURNSTILE_SECRET_KEY` in Vercel.

### 2. Professional Domain Email & Resend Deliverability
Using `@shenaworksltd.com` instead of `@gmail.com` boosts procurement trust, stops quote confirmations landing in spam, and reinforces local brand credibility.
1. Set up **Google Workspace** or **Zoho Mail** (Zoho has a free/low-cost Kenya-friendly tier) for `info@shenaworksltd.com` and `enquiries@shenaworksltd.com`.
2. In **Resend** → **Domains** → Add `shenaworksltd.com` and add the exact **SPF**, **DKIM**, and **DMARC** DNS records in Cloudflare.
3. Set `RESEND_API_KEY`, `EMAIL_FROM="Shena Works <enquiries@shenaworksltd.com>"`, and `ENQUIRY_TO_EMAIL="enquiries@shenaworksltd.com"` in Vercel.
4. Update `contact.email` in Payload `/admin` → **Site Settings** so the header, footer, contact page, and JSON-LD all switch to your domain email in one place.
5. *(Optional, high-impact)* Set up the **Telegram Bot** (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`) so Newton / site managers get an instant phone alert the second a website enquiry lands.

### 3. Production Security Flip
1. Visit your live site and submit a real test enquiry on `/contact` (confirm Turnstile passes, email arrives, `/thank-you` shows the reference ID, and browser DevTools Console has zero CSP violation reports).
2. In Vercel Production Env Vars, set `CSP_ENFORCE=true` and redeploy.
3. In Payload `/admin`, ensure all staff accounts use unique 16+ character passwords (stored in a password manager) and delete any temporary seed/test accounts.

---

## Phase B — Client Content Pack in Payload `/admin` (Week 1)

Code alone gets you indexed; **real Meru evidence** gets you ranked #1 and hired. Log in to `https://www.shenaworksltd.com/admin` and upload these 6 items in priority order:

| Priority | Item (Tracker ID) | Where in `/admin` | Why it matters for Meru SEO & leads |
|---:|---|---|---|
| **1** | **Meru Office Address, Pin & Hours (`I-05`)** | `Locations → Meru` + `Site Settings` | Exact street/building address, Google Maps embed URL, and opening hours — must match your Google Business Profile character-for-character (NAP consistency). |
| **2** | **Real Meru Project & Crew Photos (`I-08`)** | `Media`, `Projects`, `Services`, `Home Page` | Replace every stock photo with real Shena Works photos (roads, cabro, Black Perch, Pin Hideout, Dukes, Newton portrait). Use descriptive filenames (`cabro-paving-meru-black-perch.jpg`) and descriptive `alt` text. |
| **3** | **Real Equipment Fleet Specs & Photos (`I-10`)** | `Equipment` (4+ draft machines) | Fill in real make, model, operating weight/capacity, and real photos for each machine, then switch `_status` from `Draft` → `Published`. This unlocks `/equipment/excavators`, `/equipment/graders`, etc., letting you rank for `"excavator hire Meru"`. |
| **4** | **NCA, BRS & KRA Certificates (`I-01`, `I-02`)** | `Credentials` + `Site Settings → Proof Items` | Upload redacted PDFs and mark `verified = true`. Unlocks the `ProofBar` on the homepage and `/about/credentials-and-safety` for procurement teams. |
| **5** | **2–3 Signed Client Testimonials (`I-09`)** | `Testimonials` | Get written WhatsApp/email permission from private or hospitality clients (never publish public-official endorsements on Home/Leadership) and publish. Unlocks `TestimonialBlock`. |
| **6** | **Social & Profile Links (`I-12`, `I-15`)** | `Site Settings` | Add your real LinkedIn Company Page, Facebook Page, and Company Profile PDF download. |

---

## Phase C — Google Business Profile: Winning the Meru Map Pack #1 Spot (Week 1–2)

For `"road construction Meru"`, `"cabro paving Meru"`, `"building contractors Meru"`, and `"excavator hire Meru"`, **Google Maps (the 3-pack)** captures more than half of all clicks and phone calls.

### 1. Claim & Verify Your Meru Profile
1. Go to [business.google.com](https://business.google.com) signed in with the **Shena Works Google account** (`theshenaworks@gmail.com` or `info@shenaworksltd.com`).
2. **Business name:** `Shena Works Limited` *(never stuff keywords like "Best Road Contractors Meru" — Google suspends profiles for that)*.
3. **Primary category:** `Construction company` (or `Road construction company` if roads/earthworks are your #1 lead source).
4. **Secondary categories (add all that apply):**
   - `Road construction company`
   - `Paving contractor`
   - `Excavating contractor`
   - `Construction equipment supplier`
   - `Interior designer`
5. **Address & Service Area:**
   - Pin your exact Meru office / plant yard location (complete video/postcard verification).
   - Add Service Areas: `Meru County`, `Meru`, `Makutano`, `Nkubu`, `Maua`, `Timau`, `Chuka`, `Tharaka-Nithi County`, `Isiolo`, `Nanyuki`, `Laikipia County`, `Embu`.
6. **Exact NAP Match (Critical):**
   - Phone: `+254 718 971 896`
   - Website: `https://www.shenaworksltd.com/locations/meru` *(or `https://www.shenaworksltd.com/` — keep consistent everywhere)*
   - Opening hours: match `/locations/meru` exactly.

### 2. Populate Profile Sections
- **Services:** Add each published service with plain-English descriptions (Road Construction & Earthworks, Cabro Block Paving, General Building Construction, Interior Design & Fit-Out, Project Management, Excavator Hire, Motor Grader Hire, Vibratory Roller Hire, Bulldozer Hire).
- **Photos (Upload 15–25 real photos in Month 1):**
  - Logo + Cover photo (real Shena machine or crew on a Meru site).
  - 5+ photos of your yellow plant/machinery in action.
  - 5+ before/after cabro paving and road grading photos in Meru.
  - 5+ finished hospitality/building shots (Black Perch Lounge, Pin Hideout, Dukes Cottages).
  - *Tip:* Take photos on a phone with GPS location enabled on site in Meru so genuine local EXIF context is preserved.
- **Google Posts:** Post 1 short update every 2 weeks (a photo from a current Meru site + 2 sentences + "Call now" or "Learn more" link to the relevant service page).

### 3. Build a Repeatable Google Review Engine (Biggest Local Ranking Factor)
Getting **15–30 genuine 5-star reviews** from real Meru clients puts you ahead of nearly every construction contractor in Meru County.
1. In GBP Dashboard → click **Ask for reviews** → copy your short review URL (`https://g.page/r/.../review`).
2. After every completed site visit, machine hire, or project handover, send this WhatsApp message to the client:
   > *"Hi [Client Name], thank you for working with Shena Works on [project/machine hire] in [Meru/area]. If you were happy with our work, a quick 2-line Google review really helps local clients in Meru find us: [GBP Review Link]. Asante sana — Newton, Shena Works."*
3. **Reply to every single review within 48 hours**, naturally mentioning the service and Meru location (e.g., *"Thank you [Name] — we enjoyed delivering the cabro paving and drainage works at your Makutano compound!"*).

---

## Phase D — Google Search Console (Week 1)

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Click **Add property** → choose **Domain** (not URL prefix) → enter `shenaworksltd.com`.
3. Copy the Google TXT verification record and paste it into **Cloudflare DNS** (`TXT @ google-site-verification=...`), then click **Verify**.
4. In the left menu → **Sitemaps** → submit:
   `https://www.shenaworksltd.com/sitemap.xml`
5. Use **URL Inspection** → **Request Indexing** on your highest-value Meru pages first:
   - `https://www.shenaworksltd.com/`
   - `https://www.shenaworksltd.com/locations/meru`
   - `https://www.shenaworksltd.com/services/road-construction-and-earthworks`
   - `https://www.shenaworksltd.com/services/road-construction-and-earthworks/cabro-paving`
   - `https://www.shenaworksltd.com/services/general-construction`
   - `https://www.shenaworksltd.com/equipment`
   - `https://www.shenaworksltd.com/contact`
6. Check **Search Console → Performance** monthly to see which Meru search terms bring impressions (e.g., `"cabro blocks price meru"`, `"grader hire meru"`) and write new Insights articles targeting exact questions people search for.

---

## Phase E — Google Analytics 4 (GA4) & Conversion Tracking (Week 1)

Your site already fires consent-gated GA4 events (no cookies set until a visitor accepts analytics). You just need to plug in your GA4 ID and mark the conversion events:

1. Go to [analytics.google.com](https://analytics.google.com) → **Admin** → **Create Property** (`Shena Works Limited`, Timezone: `Kenya (GMT+03:00)`, Currency: `Kenyan Shilling (KES)`).
2. Under **Data Streams** → **Web** → enter `https://www.shenaworksltd.com` → copy your **Measurement ID** (`G-XXXXXXXXXX`).
3. Add `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in **Vercel → Settings → Environment Variables** (Production) and redeploy.
4. Visit the site, click **"Accept analytics"** on the cookie banner, click a WhatsApp button and submit a test quote, then verify events appear in **GA4 → Reports → Realtime**.
5. After events appear (within 24 hours), go to **GA4 → Admin → Events** and toggle **Mark as key event (conversion)** on these 5 lead events:
   - `quote_submit` (project/general quote form submitted)
   - `hire_submit` (equipment hire form submitted)
   - `whatsapp_click` (WhatsApp button clicked anywhere on site)
   - `call_click` (phone number clicked)
   - `email_click` (email link clicked)
6. **Link Search Console to GA4:** In **GA4 → Admin → Product Links → Search Console Links**, link `shenaworksltd.com` so organic keyword data appears inside GA4.

---

## Phase F — WhatsApp Business & Local Meru Citations (Week 2)

### 1. WhatsApp Business App (`+254 718 971 896`)
- Set Business Name: `Shena Works Limited`
- Category: `Construction Company`
- Description: `Meru-based road construction, cabro paving, building construction & heavy plant hire across Meru County and Mount Kenya.`
- Address & Hours: match your GBP and `/locations/meru` exactly.
- Website: `https://www.shenaworksltd.com`
- **Catalog:** Add items for *Road Construction & Cabro Paving*, *Building Construction*, *Excavator Hire*, *Motor Grader Hire*, *Roller Hire* — each linking back to its exact page on `shenaworksltd.com`.
- **Quick Replies:** Set `/quote` (asks for site location in Meru/Mount Kenya, scope, and drawings/approximate m²) and `/hire` (asks for machine type, site location, start date, duration, wet/dry rate) so leads get fast, structured replies in under 15 minutes.

### 2. High-Trust Kenyan & Local Citations (Exact NAP on Every One)
Create/update profiles using the **exact same Name, Meru Address, Phone (`+254 718 971 896`), and Website URL**:
1. **National Construction Authority (NCA)** — ensure your registered contractor record is active and matches `Shena Works Limited`.
2. **LinkedIn Company Page** — add link to Payload `Site Settings → social.linkedinUrl`.
3. **Facebook Business Page** — add link to Payload `Site Settings → social.facebookUrl` and link it to WhatsApp Business.
4. **Bing Places for Business** ([bingplaces.com](https://www.bingplaces.com)) — you can import directly from Google Business Profile in 2 clicks.
5. **Apple Business Connect** ([businessconnect.apple.com](https://businessconnect.apple.com)) — puts your Meru office on Apple Maps for iPhone users.
6. **Kenyan Business Directories:** Kenya Business Directory, Yellow Pages Kenya (`yellowpageskenya.com`), BusinessList Kenya (`businesslist.co.ke`), and PigiaMe/Jiji (for equipment hire visibility linking back to `/equipment`).

---

## Phase G — 30 / 60 / 90-Day Playbook to Hold #1 in Meru

| Timeframe | Actions |
|---|---|
| **First 30 Days** | Publish real Meru photos (`I-08`), real fleet specs (`I-10`), verified Meru address (`I-05`), verify GBP + Search Console + GA4, collect your first **10 Google Reviews** from past Meru clients, and publish 2 GBP photo updates. |
| **Days 31–60** | Upload NCA/BRS/KRA certificates (`I-01`/`I-02`) to unlock `ProofBar` & Credentials page, publish 2–3 signed client testimonials (`I-09`), add 2 new Meru completed projects with before/after photos (mentioning real areas like Makutano, Nkubu, Maua, Timau), and reach **20 Google Reviews**. |
| **Days 61–90** | Review Google Search Console queries → publish 2 new Meru-specific Insights guides answering real local searches (e.g., *"Cabro Paving Cost per Square Metre in Meru (2026)"*, *"How to Prepare an Access Road for Meru's Rainy Season"*), test `scripts/restore-test.sh` on a Neon branch, and audit GA4 key events (`quote_submit`, `hire_submit`, `whatsapp_click`, `call_click`) to double down on the pages generating the most leads. |
