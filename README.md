# LearnSpace Library — Next.js Website

A modern, responsive website for LearnSpace Library, Khairthal, Rajasthan.

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Tailwind CSS imports & custom animations
│   ├── layout.tsx       # Root layout with SEO metadata
│   └── page.tsx         # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Sticky navbar with mobile menu
│   ├── Hero.tsx          # Hero section with CTAs
│   ├── About.tsx         # About section with stats
│   ├── Facilities.tsx    # Facility cards with icons
│   ├── Pricing.tsx       # 3-tier pricing cards
│   ├── Gallery.tsx       # Image gallery (placeholders)
│   ├── Testimonials.tsx  # Student reviews
│   ├── FAQ.tsx           # Accordion FAQ
│   ├── Contact.tsx       # Contact info + Google Maps
│   ├── Footer.tsx        # Footer with links
│   ├── WhatsAppButton.tsx# Floating WhatsApp button
│   └── useScrollAnimation.tsx # Scroll-triggered fade-in hook
```

## Customization

- **Phone number**: Search for `919999999999` and replace with your actual number
- **Gallery images**: Replace placeholder divs in `Gallery.tsx` with `<Image>` tags
- **Google Maps**: Update the iframe `src` in `Contact.tsx` with your exact location embed URL
- **Pricing**: Edit the `plans` array in `Pricing.tsx`

## Deploy to Vercel

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **"New Project"** → Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site will be live at `your-project.vercel.app`

Or use the CLI:

```bash
npm i -g vercel
vercel
```

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **TypeScript**
