# Talha Tariq — AI / ML Engineer Portfolio

A premium, modern portfolio website built with Next.js 14, React, Tailwind CSS, and Framer Motion. Showcases AI/ML engineering projects, skills, experience, and a contact form integrated with Formspree.

## Live Demo

Deploy to Vercel for a live URL: `https://your-portfolio-name.vercel.app`

## Features

- **Premium Light Theme** — Elegant white, brown, beige, and soft gray palette
- **Framer Motion Animations** — Scroll reveals, hover effects, page transitions, animated counters
- **Alternating Project Layout** — Inspired by modern developer portfolios with floating description cards
- **Responsive Design** — Optimized for mobile, tablet, desktop, and large screens
- **Experience Timeline** — Professional work history with visual timeline
- **Education Section** — Academic credentials and certifications
- **Animated Statistics** — Counter animations for key metrics
- **Contact Form** — Formspree integration with loading states and validation
- **Performance Optimized** — Next.js Image optimization, lazy loading, native fetch API
- **Accessible** — Semantic HTML, ARIA labels, keyboard-friendly navigation
- **SEO Ready** — Open Graph metadata and semantic structure

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| UI | React 18 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion 12 |
| Fonts | Inter + Playfair Display (Google Fonts) |
| Contact | Formspree |
| Deployment | Vercel |

## Project Structure

```
portfolio/
├── app/
│   ├── layout.js          # Root layout, fonts, metadata
│   ├── page.js            # Main page with loading screen
│   └── globals.css        # Global styles & design tokens
├── components/
│   ├── ui/
│   │   ├── AnimatedCounter.js
│   │   ├── LoadingScreen.js
│   │   ├── Reveal.js
│   │   └── SectionHeading.js
│   ├── About.js
│   ├── Contact.js
│   ├── Education.js
│   ├── Experience.js
│   ├── Footer.js
│   ├── Header.js
│   ├── Hero.js
│   ├── Projects.js
│   ├── Skills.js
│   └── Stats.js
├── data/
│   ├── education.js       # Education & certifications
│   ├── experience.js      # Work experience
│   ├── profile.js         # Personal info & stats
│   ├── projects.js        # Featured projects
│   └── skills.js          # Skill categories
├── public/                # Static assets (add profile photo here)
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 8+

### Installation

```bash
cd portfolio
npm install
```

### Environment Variables

Create a `.env.local` file in the `portfolio/` directory:

```env
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_id_here
```

Get your Formspree ID at [formspree.io](https://formspree.io).

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Customization

### Profile Photo

Replace the initials placeholder in `components/Hero.js` with a Next.js `Image` component pointing to your photo in `public/profile.jpg`.

### Projects

Edit `data/projects.js` to add GitHub repo URLs, live demo links, and project screenshots.

### Skills

Edit `data/skills.js` to update skill categories and technologies.

### Experience & Education

Edit `data/experience.js` and `data/education.js` for your work history and credentials.

### Colors

Customize the palette in `tailwind.config.js`:

```js
colors: {
  cream: '#FFFBF7',
  beige: { ... },
  brown: { ... },
}
```

## Deployment (Vercel)

1. Push the `portfolio/` folder to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Set environment variable: `NEXT_PUBLIC_FORMSPREE_ID`
4. Deploy

Your site will be live at `https://your-project.vercel.app`.

## Screenshots

> Add screenshots of your deployed portfolio here after deployment.

| Section | Description |
|---------|-------------|
| Hero | Profile presentation with CTAs and social links |
| Projects | Alternating layout with floating description cards |
| Skills | Categorized technology badges |
| Experience | Timeline with work history |
| Contact | Professional form with info cards |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

MIT License — open source and free to use.

---

**Built by Talha Tariq** — AI / ML Engineer
Last Updated: June 2026
