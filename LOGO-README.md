# Aqua Technologies Wave Logo System

## Assets Delivered
- `wave-logo.svg` - Primary color (#06B6D4)
- `wave-logo-white.svg` - White variant for dark backgrounds
- `favicon.svg` - Simplified 2-wave version for small sizes
- `LogoWave.jsx` - React component

## Usage Examples

### Header Implementation
```jsx
import LogoWave from './Component/LogoWave';

// With wordmark
<a href="/" aria-label="Aqua Technologies home" className="flex items-center gap-3">
  <LogoWave size={32} />
  <span className="font-semibold text-lg">AQUA TECHNOLOGIES</span>
</a>

// White variant on dark background
<LogoWave size={24} white={true} />

// Custom color
<LogoWave size={28} color="#1E40AF" />
```

### Accessibility Best Practice
```jsx
<a href="/" aria-label="Aqua Technologies home" className="flex items-center gap-3">
  <LogoWave size={32} />
  <span className="sr-only">Aqua Technologies</span>
</a>
```

## Size Recommendations
- **Header**: 24-32px
- **Mobile header**: 20-24px  
- **Favicon**: Use favicon.svg (simplified 2-wave)
- **Minimum size**: 16px (all waves remain visible)

## Spacing Guidelines
- **Clear space**: Minimum 0.5x logo size on all sides
- **With wordmark**: 8-12px gap between logo and text
- **Vertical alignment**: Center-align logo with text baseline

## Color Usage
- **Primary**: #06B6D4 (logo-aqua)
- **White variant**: Use on saturated backgrounds (blue gradients, dark themes)
- **Contrast**: Ensure 3:1 minimum contrast ratio

## PNG Export Sizes
Generate PNG exports at: 16px, 32px, 64px, 128px
- Use online SVG to PNG converter
- Export both color and white variants
- Maintain crisp edges at all sizes

## Tailwind Integration
Add to tailwind.config.js:
```js
colors: {
  'logo-aqua': '#06B6D4'
}
```

Use in classes: `text-logo-aqua`, `bg-logo-aqua`, `border-logo-aqua`