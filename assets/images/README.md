# Assets Directory Structure

This directory contains all static assets for the EventHub application.

## Directory Structure

```
src/assets/
├── images/
│   ├── logos/          # Company logos, brand assets
│   ├── icons/          # Custom icons and graphics
│   ├── backgrounds/    # Background images
│   ├── testimonials/   # Customer photos and testimonials
│   ├── features/       # Feature showcase images
│   ├── mobile/         # Mobile app screenshots
│   └── misc/           # Other miscellaneous images
├── videos/             # Video files
└── documents/          # PDF files, documents
```

## Usage

Import images using ES6 imports:

```javascript
import heroImage from '../assets/images/backgrounds/hero-bg.jpg';
import logo from '../assets/images/logos/eventhub-logo.svg';

// Use in JSX
<img src={heroImage} alt="Hero background" />
<img src={logo} alt="EventHub Logo" />
```

## File Naming Convention

- Use kebab-case for file names: `hero-background.jpg`
- Be descriptive: `customer-testimonial-john-doe.jpg`
- Include size indicators when needed: `logo-large.svg`, `icon-small.png`