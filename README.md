# Muhammad Qasim | Software Quality Assurance Engineer

Personal portfolio website for **Muhammad Qasim**, Software Quality Assurance Engineer specializing in manual testing, Selenium WebDriver (C#), Playwright (Page Object Model), Postman API validation, and mobile/web application QA.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Animations**: GSAP + ScrollTrigger, CSS keyframe aurora & orbital motion, Pointer spotlight & 3D card tilt
- **Icons**: Lucide React
- **SEO**: Semantic HTML5, Open Graph tags, Twitter Card metadata, Schema.org JSON-LD (`Person`)

## Project Structure

```text
├── index.html                        # SEO metadata, Open Graph, JSON-LD, Google Fonts
├── public/
│   └── assets/
│       ├── cv/                       # Downloadable CV PDF placeholder
│       └── certificates/             # Certificate image placeholder folder
├── src/
│   ├── animations/
│   │   └── usePortfolioAnimations.ts # GSAP + ScrollTrigger timeline & scroll reveals
│   ├── assets/images/                # Profile portrait & project showcase visuals
│   ├── components/                   # Modular portfolio sections & interactive modals
│   ├── data/portfolioData.ts         # Central data file (projects, skills, certs, links)
│   ├── utils/interactiveEffects.ts   # 3D tilt, spotlight cursor, magnetic buttons
│   ├── App.tsx
│   └── index.css                     # Warm obsidian-espresso & amber theme system
└── README.md
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server on port 3000:
   ```bash
   npm run dev
   ```
3. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

## Replacing Placeholders

1. **CV PDF**: The site serves `public/assets/cv/Muhammad-Qasim-CV.pdf`. To update it in the future, replace that file or update `PERSONAL_INFO.cvPath` and `PERSONAL_INFO.cvFileName` in `src/data/portfolioData.ts`.
2. **Certificate Images & Verification Links**:
   - Place your issued certificate image files inside `public/assets/certificates/`.
   - Update `verificationUrlPlaceholder`, `isPlaceholderUrl`, and `certificateImagePlaceholder` for each entry inside `CERTIFICATIONS` in `src/data/portfolioData.ts`.
3. **Profile / Project Photos**: The hero portrait uses `public/assets/images/Cinematic_Charcoal_Blazer_Portrait_0c50cddf.png`. Project visuals live in `src/assets/images/`.

## Contact Form Integration

By default, the contact form performs complete client-side validation and prepares an email (`mailto:`) or WhatsApp message without claiming an unconfigured backend delivered it. To enable silent HTTP form submissions:

1. Create a form endpoint on **Formspree** (or your preferred backend API `/api/contact`).
2. Set `VITE_FORMSPREE_ENDPOINT="https://formspree.io/f/your_form_id"` in your environment variables / `.env`.
3. Rebuild and deploy.

## Deployment

You can deploy the production `dist/` folder (output of `npm run build`) to **Vercel**, **Netlify**, or **Cloudflare Pages**:

1. Connect your repository or upload the `dist/` build output (`Build command: npm run build`, `Output directory: dist`).
2. Configure HTTPS/SSL and custom domain settings in your hosting provider if desired.
