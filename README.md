# Prestiige — Cleaning Service Landing Page

Built with **Next.js 14** + **Tailwind CSS** + **TypeScript**.

## Project Structure

```
cleaning-landing/
├── app/
│   ├── layout.tsx        # Root layout (fonts, metadata)
│   ├── page.tsx          # Main page (assembles all sections)
│   └── globals.css       # Global styles + Tailwind directives
├── components/
│   ├── Navbar.tsx        # Sticky nav with scroll effect + mobile menu
│   ├── Hero.tsx          # Hero section with CTA + social proof
│   ├── Services.tsx      # Service cards grid
│   ├── Features.tsx      # Pillars + Why Choose Us sections
│   ├── Testimonials.tsx  # Reviews grid
│   ├── About.tsx         # About + team section
│   ├── Contact.tsx       # Contact form + info
│   └── Footer.tsx        # Footer with links + socials
├── tailwind.config.ts    # Custom colors, fonts, animations
├── tsconfig.json
└── next.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customisation Checklist

### 1. Replace placeholder images
- **Hero**: `components/Hero.tsx` — replace the placeholder div with `<Image src="..." />`
- **Why Choose Us**: `components/Features.tsx` — replace team/action photo
- **About**: `components/About.tsx` — replace about image
- Add images to `/public/` and use Next.js `<Image>` component

### 2. Update brand name & logo
- `components/Navbar.tsx` — update logo SVG and "Prestiige" text
- `components/Footer.tsx` — same
- `app/layout.tsx` — update metadata title/description

### 3. Update real content
- Services list → `components/Services.tsx`
- Reviews → `components/Testimonials.tsx`
- Team members → `components/About.tsx`
- Contact info → `components/Contact.tsx`

### 4. Wire up the contact form
- `components/Contact.tsx` → `handleSubmit` function
- Integrate with your preferred backend (Resend, Formspree, etc.)

### 5. Colors
All brand colors are defined in `tailwind.config.ts`:
```ts
brand: {
  dark: "#0A1F1C",
  darker: "#071512",
  teal: "#00C4A0",      // primary accent
  tealLight: "#00E5BB",
  tealDim: "#1A3D38",
  card: "#112820",
  border: "#1E4039",
}
```

## Fonts Used
- **Plus Jakarta Sans** — headings (font-heading)
- **DM Sans** — body text (font-body)
Both loaded from Google Fonts via `next/font/google`.

## Notes
- All scroll-reveal animations use `IntersectionObserver` with the `.section-fade` utility class
- The navbar becomes opaque on scroll
- All sections use `id` attributes for smooth anchor navigation
