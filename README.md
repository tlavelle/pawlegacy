# 🐾 PawMemorials - Pet Memorial Website

A full-stack Next.js application for creating beautiful memorial pages to honor beloved pets. Built as a free-to-host platform with multiple monetization strategies.

## 🚀 Tech Stack (100% Free to Deploy)

| Layer | Technology | Free Tier |
|-------|-----------|-----------|
| **Framework** | Next.js 14 (App Router) | Open source |
| **Hosting** | Vercel | Free (Hobby plan) |
| **Database** | Supabase (PostgreSQL) | Free (500MB) |
| **Auth** | Supabase Auth | Free (50K MAU) |
| **Images** | Cloudinary | Free (25GB storage) |
| **Styling** | Tailwind CSS | Open source |
| **Icons** | Lucide React | Open source |
| **Payments** | Stripe | Pay per transaction |
| **Email** | Resend | Free (3K emails/month) |
| **Analytics** | Plausible / Umami | Self-hosted free |

## 📦 Features

### Core Features
- ✅ Beautiful memorial pages with photo galleries
- ✅ Multi-step memorial creation form
- ✅ Browse and search memorials by species/name
- ✅ Condolence messages from visitors
- ✅ Share memorials via link
- ✅ Responsive design (mobile-first)
- ✅ SEO optimized pages

### Premium Features (Monetization)
- 💎 Unlimited photo uploads
- 💎 Video tributes
- 💎 Custom memorial themes
- 💎 Priority placement in listings
- 💎 Ad-free experience
- 💎 Multiple pets on one page
- 💎 Custom domain
- 💎 QR codes for gravestones
- 💎 Printed memorial cards

## 💰 Monetization Strategies

### 1. Freemium Model (Primary Revenue)
- **Free Tier**: Basic memorial with 5 photos, standard theme
- **Premium ($9.99 one-time)**: Unlimited photos, video, custom themes, priority listing
- **Legacy ($29.99 one-time)**: Custom domain, printed card, QR code, lifetime guarantee

### 2. Virtual Goods & Micro-transactions
- **Virtual Candles ($2)**: Light a perpetual candle on a memorial
- **Virtual Flowers ($3-5)**: Send virtual flower arrangements
- **Memory Stars ($5)**: "Name a star" after the pet
- **Premium Condolences ($1)**: Highlighted condolence messages

### 3. Affiliate Marketing (15-30% commission)
- **Pet memorial products**: Custom frames, urns, jewelry
- **Pet portraits**: Commission-based artist marketplace
- **Memorial trees**: Partner with tree-planting services ($15-50/tree)
- **Pet loss books**: Amazon affiliate links to grief resources
- **Pet insurance**: Referral to companies for surviving pets
- **Memorial garden supplies**: Stones, markers, garden items

### 4. Advertising Revenue
- **Google AdSense**: Display ads on memorial pages and listings
- **Sponsored Content**: Pet brands sponsoring memorial sections
- **Native Advertising**: Pet services (vets, groomers) in sidebar
- **Estimated RPM**: $5-15 per 1000 pageviews in the pet niche

### 5. Print-on-Demand
- **Memorial cards**: Custom printed sympathy cards ($5-15)
- **Photo books**: Curated memorial photo books ($20-50)
- **Canvas prints**: Pet photo canvas prints ($30-80)
- **Custom merchandise**: Mugs, pillows, ornaments with pet photo

### 6. Partnerships & B2B
- **Veterinary clinics**: White-label memorials for vet practices ($50-200/month)
- **Pet cremation services**: Integrated memorial links
- **Pet shelters**: Memorial pages for passed shelter animals
- **Pet insurance companies**: Sponsored grief resources

### 7. Subscription Services
- **Annual Premium ($4.99/year)**: Extended features, annual photo book
- **Family Plan ($14.99/year)**: Multiple memorials, family account
- **Memorial newsletter**: Weekly pet stories, grief support content

### 8. Donations & Crowdfunding
- **Ko-fi / Buy Me a Coffee**: Direct donations from users
- **GoFundMe integration**: Help families with pet medical bills
- **Memorial donations**: "In lieu of flowers, donate to..." feature

## 📊 Revenue Projections

| Source | Monthly (Year 1) | Monthly (Year 2) | Monthly (Year 3) |
|--------|-----------------|-----------------|-----------------|
| Premium Upgrades | $500 | $2,000 | $5,000 |
| Virtual Goods | $200 | $800 | $2,000 |
| Affiliate Revenue | $300 | $1,500 | $4,000 |
| Advertising | $100 | $1,000 | $3,000 |
| Print-on-Demand | $200 | $1,000 | $3,000 |
| B2B Partnerships | $0 | $500 | $2,000 |
| **Total** | **$1,300** | **$6,800** | **$19,000** |

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ installed
- A Vercel account (free)
- A Supabase account (free)

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

Create a `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_KEY=your_service_key

# Stripe (for payments)
STRIPE_SECRET_KEY=your_stripe_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key
STRIPE_WEBHOOK_SECRET=your_webhook_secret

# Cloudinary (for images)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (Resend)
RESEND_API_KEY=your_resend_key
```

### Database Setup (Supabase)

Run this SQL in your Supabase SQL editor:

```sql
-- Create pets table
CREATE TABLE pets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  species TEXT NOT NULL,
  breed TEXT,
  birth_date DATE,
  death_date DATE,
  photo_url TEXT,
  owner_name TEXT NOT NULL,
  owner_email TEXT,
  story TEXT NOT NULL,
  traits TEXT[],
  views INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create condolences table
CREATE TABLE condolences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  message TEXT NOT NULL,
  relationship TEXT,
  highlighted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create photos table
CREATE TABLE photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  caption TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create virtual goods table
CREATE TABLE virtual_goods (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  pet_id UUID REFERENCES pets(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- 'candle', 'flower', 'star'
  buyer_name TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE condolences ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE virtual_goods ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public read access" ON pets FOR SELECT USING (true);
CREATE POLICY "Public read condolences" ON condolences FOR SELECT USING (true);
CREATE POLICY "Public read photos" ON photos FOR SELECT USING (true);
CREATE POLICY "Public read virtual goods" ON virtual_goods FOR SELECT USING (true);

-- Insert policies
CREATE POLICY "Anyone can create pets" ON pets FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can add condolences" ON condolences FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can upload photos" ON photos FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can buy virtual goods" ON virtual_goods FOR INSERT WITH CHECK (true);
```

## 🌐 Deployment

### Deploy to Vercel (Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Add environment variables in Vercel dashboard
4. Click "Deploy" — done!

### Custom Domain
- Buy a domain from Namecheap/Cloudflare ($10-15/year)
- Add it in Vercel dashboard → Settings → Domains
- Configure DNS records as instructed

## 📈 Growth Strategy

1. **SEO**: Target long-tail keywords like "pet memorial pages", "dog memorial website"
2. **Social Media**: Share touching memorials (with permission) on Instagram/TikTok
3. **Partnerships**: Collaborate with pet influencers and veterinarians
4. **Content Marketing**: Blog posts about pet loss, grief support
5. **Community**: Build a Facebook group for pet loss support
6. **Referrals**: "Share & get premium features" referral program

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── not-found.tsx       # 404 page
│   ├── about/
│   │   └── page.tsx        # About page with pricing
│   ├── create/
│   │   └── page.tsx        # Create memorial form
│   └── memorials/
│       ├── page.tsx        # Browse all memorials
│       └── [id]/
│           └── page.tsx    # Individual memorial page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── MemorialCard.tsx    # Memorial preview card
│   ├── MemorialDetail.tsx  # Full memorial view
│   └── CondolenceSection.tsx # Condolence form & list
└── lib/
    └── data.ts             # Data types and sample data
```

## 🤝 Contributing

This is an open-source project. Contributions are welcome!

## 📄 License

MIT License - feel free to use this for your own pet memorial platform.

---

Built with ❤️ for pets everywhere 🐾
