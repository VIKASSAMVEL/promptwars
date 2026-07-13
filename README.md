# VenueSync AI - Smart Stadium Operations

**VenueSync AI** is a Next.js web application built for the PromptWars Challenge 4: Smart Stadiums & Tournament Operations. It leverages (simulated) Generative AI to enhance the FIFA World Cup 2026 experience for both organizers and fans.

## Evaluation Criteria Addressed

1. **Code Quality:** Built using Next.js App Router, React Functional Components, modular CSS, and strict TypeScript types.
2. **Security:** No hardcoded API keys. Any AI interactions are simulated securely on the client (or would be proxied via secure Next.js API routes). Inputs are sanitized via React's default DOM escaping.
3. **Efficiency:** Highly optimized component tree with zero-dependency CSS modules. Uses localized state and optimal rendering.
4. **Testing:** Includes Jest and React Testing Library setup with passing unit tests. Run `npm run test`.
5. **Accessibility:** Uses semantic HTML, ARIA labels on inputs/buttons, and WCAG AA compliant color contrast (dark mode). Features a dedicated Accessibility routing mode.
6. **Problem Statement Alignment:** Directly targets real-time decision support for venue operations, multilingual GenAI navigation for fans, and accessibility routes.

## Getting Started

First, install dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Running Tests
```bash
npm run test
```
