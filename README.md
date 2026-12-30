# Jimi Saputera - Personal Portfolio

Independent Technology Builder exploring software engineering, artificial intelligence, computational systems, and entrepreneurship.

## Overview

Production-ready personal portfolio website built with pure HTML, CSS, and vanilla JavaScript. Features a distinctive editorial design inspired by Swiss graphic design and experimental digital architecture.

## Tech Stack

- HTML5
- CSS3 (custom design system, no frameworks)
- Vanilla JavaScript
- SVG (custom illustrations)
- Google Fonts (Space Grotesk, Inter)

## Features

- ✅ Responsive design (mobile-first)
- ✅ Bilingual (English/Indonesian)
- ✅ Project filtering
- ✅ Custom SVG illustrations
- ✅ Scroll animations
- ✅ Accessible (semantic HTML, ARIA labels)
- ✅ SEO optimized
- ✅ Lightweight (no dependencies)
- ✅ Reduced motion support

## Project Structure

```
porto/
├── index.html              # Home page
├── projects.html           # Projects archive
├── research.html           # Research & experiments
├── about.html              # About page
├── contact.html            # Contact page
├── robots.txt              # SEO
├── sitemap.xml             # SEO
├── README.md               # Documentation
└── assets/
    ├── css/
    │   ├── main.css        # Design system
    │   ├── layout.css      # Grid & structure
    │   ├── components.css  # UI components
    │   ├── animations.css  # Scroll effects
    │   └── responsive.css  # Mobile styles
    ├── js/
    │   ├── main.js         # Core functionality
    │   ├── navigation.js   # Mobile nav
    │   ├── projects.js     # Filtering
    │   └── translations.js # i18n system
    ├── svg/
    │   ├── neuro-lab.svg   # Neural network
    │   ├── agent-node.svg  # Agent architecture
    │   ├── transcore.svg   # Systems engineering
    │   ├── runtime.svg     # Runtime execution
    │   ├── peradaban.svg   # Civilization sim
    │   ├── clytie.svg      # Venture identity
    │   ├── hesperielle.svg # Hospitality venture
    │   └── icons/
    │       └── icons.svg   # UI icons
    └── images/
        └── profile.jpg     # (to be added)
```

## Local Development

1. Clone repository:
```bash
git clone <repository-url>
cd porto
```

2. Serve locally (choose one):

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

3. Open browser:
```
http://localhost:8000
```

## Deployment to Vercel

### Method 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd porto
vercel

# Follow prompts, then deploy to production
vercel --prod
```

### Method 2: GitHub + Vercel Dashboard

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Other
   - Root Directory: `./` (or leave default)
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
6. Click "Deploy"

### Method 3: Vercel Git Integration

```bash
vercel --prod
vercel link
git push
```

After deployment, update `sitemap.xml` and `robots.txt` with actual domain.

## Validation

**HTML validation:**
```bash
# Using validator.nu (requires internet)
curl -H "Content-Type: text/html; charset=utf-8" \
  --data-binary @index.html \
  https://validator.w3.org/nu/?out=gnu
```

**JavaScript syntax:**
```bash
node -c assets/js/main.js
node -c assets/js/navigation.js
node -c assets/js/projects.js
node -c assets/js/translations.js
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external dependencies (except fonts)
- Lightweight CSS (~15KB total)
- Minimal JavaScript (~8KB total)
- Optimized SVG
- Fast first paint
- Mobile-optimized

## Customization

**Colors:** Edit CSS variables in `assets/css/main.css`

**Typography:** Update font imports in HTML `<head>` and CSS variables

**Content:** Edit HTML files directly

**Translations:** Update `translations` object in `assets/js/translations.js`

**Projects:** Add entries in `projects.html` with matching SVG

## Notes

- Profile photograph placeholder ready in About page
- Sitemap uses placeholder domain (update after deployment)
- All project data verified against specification
- No fabricated achievements or credentials
- Language switching persists via localStorage

## Contact

Email: williamcassanova54@gmail.com  
GitHub: https://github.com/williamcassanova

---

Built with curiosity. Designed for clarity. Shipped with confidence.
