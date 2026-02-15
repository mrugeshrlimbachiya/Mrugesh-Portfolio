# 🚀 Mrugesh Limbachiya — Portfolio Website

A modern, responsive developer portfolio built with **React + Vite**, optimized for **Vercel** deployment.

---

## ✨ Features

- **Dark editorial design** with electric-cyan accent palette
- **Typewriter hero** with rotating role titles
- **Animated skill bars** triggered on scroll
- **Tabbed experience section** for client-based work
- **Contact form** with full client-side validation
- **Fully accessible** (WCAG AA) with skip links, ARIA labels, focus management
- **SEO meta tags** (Open Graph + Twitter Card)
- **Mobile-first** responsive design (320px – 1600px)
- **Performance optimized**: lazy images, CSS animations (GPU-accelerated), Vite bundling

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg           # Site favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky nav + mobile hamburger
│   │   ├── Navbar.css
│   │   ├── Hero.jsx           # Hero + typewriter + code card
│   │   ├── Hero.css
│   │   ├── About.jsx          # Professional background + highlights
│   │   ├── About.css
│   │   ├── Experience.jsx     # Tabbed work experience + projects
│   │   ├── Experience.css
│   │   ├── Skills.jsx         # Animated skill bars + tag cloud
│   │   ├── Skills.css
│   │   ├── Certifications.jsx # Certificate cards
│   │   ├── Certifications.css
│   │   ├── Contact.jsx        # Form with validation + social links
│   │   ├── Contact.css
│   │   ├── Footer.jsx         # Site footer + social icons
│   │   └── Footer.css
│   ├── hooks/
│   │   └── useReveal.js       # IntersectionObserver for scroll animations
│   ├── styles/
│   │   └── globals.css        # CSS custom properties, resets, utilities
│   ├── App.jsx                # Root component (assembles all sections)
│   └── main.jsx               # React DOM entry point
├── index.html                 # HTML shell with SEO meta tags
├── vite.config.js             # Vite build configuration
├── vercel.json                # Vercel routing + security headers
├── package.json
└── README.md
```

---

## 🛠️ Installation & Local Development

### Prerequisites

- Node.js ≥ 18.x
- npm ≥ 9.x (or yarn / pnpm)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/mrugeshrlimbachiya/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
# Output: dist/ directory
```

---

## 🌐 Deployment on Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B — GitHub integration

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Set the following build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. ✅

The `vercel.json` already handles:
- SPA routing (all routes → `index.html`)
- Security headers (X-Frame-Options, CSP, etc.)
- Long-term asset caching

---

## 🎨 Customisation Guide

### Update personal info

| What to change | File |
|---|---|
| Name, tagline, CTA links | `src/components/Hero.jsx` |
| About text, education | `src/components/About.jsx` |
| Work experience & clients | `src/components/Experience.jsx` |
| Skills & proficiency levels | `src/components/Skills.jsx` |
| Certifications list | `src/components/Certifications.jsx` |
| Social links, email | `src/components/Contact.jsx` & `Footer.jsx` |
| Resume PDF link | `src/components/Navbar.jsx` & `Hero.jsx` |

### Change colors & fonts

Edit CSS custom properties in `src/styles/globals.css`:

```css
:root {
  --bg-primary:  #080c14;   /* Main background */
  --accent:      #00d4ff;   /* Primary accent color */
  --text-primary: #f0f4ff;  /* Body text */
  /* ... */
}
```

To swap fonts, update the Google Fonts import in `index.html` and `--font-display` / `--font-body` variables.

### Enable real form submission

The contact form in `Contact.jsx` has a placeholder submission block. To enable real emails:

**Using Formspree (easiest):**
1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form and copy your endpoint ID
3. Uncomment and update the fetch call in `Contact.jsx`:
```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(fields),
});
```

**Using EmailJS:**
1. Install: `npm install @emailjs/browser`
2. Follow the [EmailJS docs](https://www.emailjs.com/docs/) for React integration.

---

## 📈 Performance Tips

- Add a real `og-image.png` (1200×630px) to `/public/` for social sharing previews
- Add a `favicon.svg` or `.ico` to `/public/`
- Enable Vercel Analytics via the Vercel dashboard for real traffic insights
- Consider [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) in your GitHub Actions for automated audits

---

## 🔗 Social Links

| Platform | URL |
|---|---|
| LinkedIn | https://www.linkedin.com/in/mrugesh-limbachiya/ |
| GitHub | https://github.com/mrugeshrlimbachiya |
| Medium | https://medium.com/@mrugeshrlimbachiya |
| Fiverr | https://www.fiverr.com/s/38QXY5k |
| Upwork | https://www.upwork.com/freelancers/~012e28d512247b11ec |

---

## 📄 License

MIT © Mrugesh Limbachiya — free to use and adapt for personal portfolio purposes.
