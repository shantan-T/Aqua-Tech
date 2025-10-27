# Header + Hero Components - Accessibility Guidelines

## Critical Rule: Single H1 Per Page

**Header must never contain `<h1>`. Ensure only hero has H1.**

## Component Usage

### AquaHeader.jsx
- **NO H1** - Brand uses `<span>` with `text-base` size
- Compact header with `h-16` height
- Logo link has `aria-label="Aqua Technologies home"`
- Screen reader text via `sr-only` class

### AquaHero.jsx  
- **SINGLE H1** - Main page heading only
- Uses semantic `<main>` and `<section role="region">`
- H1 classes: `font-poppins font-extrabold text-6xl md:text-5xl sm:text-3xl`

## Required Fonts
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

## Placeholders to Replace
- Phone: `tel:+91-8148653159`
- WhatsApp: `https://wa.me/919876543210`
- Logo SVG: Replace with actual wave logo
- Navigation hrefs: Replace `#` with actual routes

## Accessibility Features
- Single H1 for SEO and screen readers
- Proper ARIA labels on all interactive elements
- Focus rings: `focus:ring-2 focus:ring-cyan-300`
- Mobile menu with `aria-expanded` and `aria-controls`
- Screen reader support via `sr-only` and `aria-label`