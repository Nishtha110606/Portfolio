# Nishtha Sureka — AI Engineer Portfolio

> A premium, editorial-design personal portfolio for an AI Engineer & ML Developer — built with Next.js 15, Framer Motion, and GSAP. Designed to make a stunning first impression on recruiters, founders, and hackathon judges.

---

## 🌐 Live Preview

**[http://localhost:3000](http://localhost:3000)** (run locally with `npm run dev`)

---

## 👩‍💻 About

**Nishtha Sureka** is a B.Tech student in Artificial Intelligence & Machine Learning at Lakshmi Narain College of Technology & Science, Bhopal. She is an AIDL Intern at Refftonix, National Hackathon Winner, and passionate about building intelligent, scalable, and user-centric applications.

- 📧 Email: nishtasureka@gmail.com
- 🔗 LinkedIn: [nishtha-sureka](https://www.linkedin.com/in/nishtha-sureka-63826b345)
- 🐙 GitHub: [Nishtha110606](https://github.com/Nishtha110606)
- 📍 Location: Bhopal, India · Open to Remote

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 (Vanilla CSS + design tokens) |
| **Animations** | Framer Motion + GSAP + ScrollTrigger |
| **Smooth Scroll** | Lenis |
| **Fonts** | Syne (display) + DM Sans (body) |
| **Image Optimization** | Next.js `<Image />` |
| **Build Tool** | Next.js Turbopack |

---

## ✨ Features

- **Cinematic Preloader** — Neural network particle canvas animation with a hold transition at 100% load
- **Custom Plexus Cursor** — Light lavender geometric mesh cursor replacing the default mouse pointer
- **Centered Hero Section** — Fully centered name, tagline, shimmer text, CTA buttons, and quick stats
- **About Me Section** — Side-by-side grid: zoomed cinematic photo on the left, bio paragraphs on the right
- **Click-to-Expand Projects** — Project case studies hidden by default, revealed on card click
- **Numbered Skills List** — Category filter tabs at the top (Python · AI/ML · CV · Full Stack · Databases · DSA) with numbered vertical skill items
- **Alternating Timeline (Experience)** — Vertical center-line experience/education timeline with circular and diamond nodes
- **Achievements Section** — Certifications and awards displayed prominently
- **Audiences Section** — Tailored messaging for Recruiters, Founders, and Judges
- **Contact Form** — Large Send Message form that composes a pre-filled email via `mailto:`
- **Scroll Progress Bar** — Thin accent-colored progress indicator at the top
- **Smooth Scrolling** — Lenis-powered buttery scroll experience
- **Noise Overlay** — Subtle grain texture for premium visual depth
- **Fully Responsive** — Mobile-first grid layout across all sections
- **SEO Optimized** — Proper meta tags, semantic HTML, and descriptive `<title>` elements
- **Zero Runtime Errors** — TypeScript strict mode, verified with `npx tsc --noEmit`

---

## 🗂️ Project Structure

```
Portfolio/
├── public/
│   ├── photo.png          # Profile photo (replace with yours)
│   └── resume.pdf         # Resume PDF (replace with yours)
├── src/
│   ├── app/
│   │   ├── globals.css    # Design tokens, global utility classes
│   │   ├── layout.tsx     # Root layout with font setup & metadata
│   │   └── page.tsx       # Main page — imports all sections
│   ├── components/
│   │   ├── Hero.tsx        # Centered hero with name, tagline, CTAs
│   │   ├── About.tsx       # Profile photo + bio paragraphs grid
│   │   ├── Projects.tsx    # Click-to-expand project case studies
│   │   ├── Skills.tsx      # Category tab header + numbered skills list
│   │   ├── Experience.tsx  # Alternating vertical timeline
│   │   ├── Achievements.tsx# Awards and certifications
│   │   ├── Audiences.tsx   # Recruiter / Founder / Judge sections
│   │   ├── Contact.tsx     # Large send message form + social links
│   │   ├── Header.tsx      # Top navigation bar (centered links)
│   │   ├── Footer.tsx      # Footer with initials and links
│   │   ├── Marquee.tsx     # Scrolling text marquee banner
│   │   ├── Preloader.tsx   # Cinematic neural network loading screen
│   │   ├── hero/
│   │   │   ├── HeroBackground.tsx  # Particle grid background
│   │   │   ├── HeroCTA.tsx         # View Projects + Download Resume buttons
│   │   │   └── ShimmerText.tsx     # Animated shimmer gradient text
│   │   └── motion/
│   │       ├── SmokeCursor.tsx     # Custom plexus mesh cursor
│   │       ├── TiltCard.tsx        # 3D tilt hover effect wrapper
│   │       ├── FadeIn.tsx          # Scroll-triggered fade entrance
│   │       ├── TextReveal.tsx      # Word-by-word text reveal
│   │       ├── Parallax.tsx        # Scroll parallax wrapper
│   │       ├── Magnetic.tsx        # Magnetic hover button effect
│   │       ├── ScrollProgress.tsx  # Top scroll progress bar
│   │       └── PageTransition.tsx  # Page-level fade-in transition
│   ├── data/
│   │   └── portfolio.ts    # ⭐ ALL content lives here — edit this file
│   ├── hooks/
│   │   └── useReducedMotion.ts  # Accessibility: respects prefers-reduced-motion
│   └── lib/
│       └── motion.ts       # Shared easing curves and animation constants
```

---

## ⚡ Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Nishtha110606/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Customization

**All portfolio content lives in a single file:**

### `src/data/portfolio.ts`

Edit the following exports to personalize the portfolio:

| Export | What it controls |
|---|---|
| `siteConfig` | Name, roles, tagline, email, social links, resume URL, photo |
| `aboutDetails` | Bio paragraphs |
| `projects` | Project title, description, tags, GitHub link, features, results |
| `skills` | Category and skill items with descriptions |
| `experience` | Work experience entries |
| `education` | Degree, institution, period |
| `achievements` | Certifications and awards |
| `audiences` | Recruiter / Founder / Judge content |
| `navItems` | Header navigation links |
| `marqueeItems` | Scrolling marquee text banner |

### Add Your Photo

Replace `public/photo.png` with your professional photo.
- **Recommended size**: 800×1067px
- **Aspect ratio**: 3:4 (portrait)
- **Format**: PNG or JPG

### Add Your Resume

Drop your resume PDF at:

```
public/resume.pdf
```

### Accent Color

Change the accent color (currently light lavender `#c4b5fd`) in [`src/app/globals.css`](src/app/globals.css):

```css
@theme {
  --color-accent: #c4b5fd;  /* Change this to your preferred accent */
}
```

---

## 🏗️ Building for Production

```bash
npm run build
```

This generates an optimized static export ready for deployment.

---

## 🚢 Deployment

Deploy to any static hosting platform:

### Vercel (Recommended)

```bash
npx vercel
```

### Netlify

```bash
npm run build
# Upload the .next folder to Netlify
```

### GitHub Pages / Any Static Host

```bash
npm run build
npm run export  # If using static export mode
```

---

## 🏆 Projects Showcased

### 1. Aivora — Smart AI Gifting · WebAR Visualization (2025)
A smart AI gift platform for personalized gifting with integrated AR representations for physical product visualization.
- **Tech**: Three.js, WebAR, FastAPI, Python, OpenAI API, React.js
- **Achievement**: Best Implementation Award — Oriental TechHack 2.0 (National Level)
- **GitHub**: [github.com/Nishtha110606/aivora](https://github.com/Nishtha110606/aivora)

### 2. Atelier AI — Computer Vision · Generative Diffusion (2025)
A Virtual Try-On system that parses human bodies and segments garments to synthesize photorealistic clothing overlays.
- **Tech**: Python, PyTorch, OpenCV, FastAPI, VITON, Generative AI
- **Result**: 22% boost in conversion metrics
- **GitHub**: [github.com/Nishtha110606/atelier-ai](https://github.com/Nishtha110606/atelier-ai)

### 3. StuWallet — Full-Stack Finance · Predictive ML (2025)
A student budgeting dashboard with digital expense splitting and an ML classifier for spending behavior analysis.
- **Tech**: Python, FastAPI, MySQL, Scikit-learn, REST APIs, React.js
- **Result**: 92% model classification accuracy, 18% monthly savings improvement
- **GitHub**: [github.com/Nishtha110606/stuwallet](https://github.com/Nishtha110606/stuwallet)

---

## 🧠 Skills

| Category | Technologies |
|---|---|
| **Python** | Core Python, FastAPI, Jupyter/Colab |
| **AI / ML** | TensorFlow, PyTorch, Scikit-learn, NLP, Feature Engineering |
| **Computer Vision** | Body Parsing, Segmentation, Pose Estimation, OpenCV |
| **Full Stack** | React.js, Node.js, Express, Next.js |
| **Databases** | MongoDB, MySQL, Redis |
| **DSA** | Data Structures, Algorithms, C++ |

---

## 🏅 Achievements

- 🥇 **Best Implementation Award** — Oriental TechHack 2.0 National Hackathon (Team Waffle · Project Aivora)
- 📜 **Python with AI Certification** — NSDC (National Skill Development Corporation)
- 💼 **AI & Data Science Internship Certification** — Refftonix

---

## 📄 License

This portfolio is personal and proprietary. The design and content belong to **Nishtha Sureka**.
Feel free to use the code structure as reference, but please do not copy the content or design directly.

---

*Built with ❤️ by Nishtha Sureka — AI Engineer & ML Developer*
