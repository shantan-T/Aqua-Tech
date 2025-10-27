
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

```jsx
import AquaHeader from './Component/AquaHeader';
import AquaHero from './Component/AquaHero';

function App() {
  return (
    <>
      <AquaHeader />
      <AquaHero />
    </>
  );
}
```

## Placeholders to Update
- Phone numbers: Replace `+918148653159` with actual number
- WhatsApp link: Update `https://wa.me/918148653159` 
- Navigation links: Replace `#` with actual routes
- CTA buttons: Update href attributes with real destinations
- Logo SVG: Replace placeholder wave icon with actual logo

## Accessibility Features
- ✅ Single H1 in hero only (header logo is NOT H1)
- ✅ Keyboard focus rings on all interactive elements
- ✅ ARIA labels for screen readers
- ✅ Semantic HTML structure
- ✅ Mobile responsive hamburger menu

## Design Tokens Used
- hero-deep: #0D47A1
- hero-mid: #1E88E5  
- hero-teal: #06B6D4
- cta-start: #1762E6
- cta-end: #0DB7D4
- body-dark: #0F172A
- muted-gray: #6B7280
- whatsapp: #25D366
- floating-call: #1E90FF

## Acceptance Checklist
- [x] Only one H1 present (in hero)
- [x] Header compact (~64px height)
- [x] Hero visual with gradient background
- [x] Accessible keyboard focus and aria labels
- [x] Mobile responsive behavior
- [x] Floating contact buttons
- [x] Scroll indicator with animation