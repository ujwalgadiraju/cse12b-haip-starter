# CSE12B (HAIP) High-Fidelity Starter Template 🚀

This is the official Next.js + Tailwind CSS starter template for **CSE12B: Human-Computer Interaction & AI-Assisted Prototyping (HAIP)** at TU Delft.

---

## 🛠️ Quick Start (Local Setup)

1. **Clone & Install:**
   ```bash
   git clone [https://github.com/ujwalgadiraju/cse12b-haip-starter.git](https://github.com/ujwalgadiraju/cse12b-haip-starter.git)
   cd haip-starter
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Workflow: From Figma to v0.dev to Next.js

1. **Design in Figma (Lab 2 & 3):** Build UI frames using Auto Layout (`Shift + A`).
2. **Scaffold in v0.dev:** Upload a screenshot or paste your prompt into [v0.dev](https://v0.dev).
3. **Copy Code:** Move generated components into `app/components/`.
4. **Audit Accessibility (WCAG 2.1 AA):** Ensure buttons are minimum 48px high and focus rings (`focus-visible:ring-2`) function during keyboard navigation (`Tab`).
5. **Deploy to Vercel (Lab 7):** Push to GitHub and deploy on [Vercel](https://vercel.com).

---

## ♿ Accessibility Safeguards
- All default buttons meet the 48px minimum touch target height.
- Global CSS includes high-contrast focus rings for keyboard accessibility.
- Includes built-in `A11yChecker` self-audit bar.
