# PriceFlow — Professional SaaS Pricing Cards Website

A responsive, modern SaaS pricing page built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or external UI libraries).

## Files Included

- `index.html` — Semantic page structure including navigation, hero, pricing cards, feature highlights, FAQ accordion, call-to-action banner, footer, and toast notification container.
- `style.css` — Dark SaaS theme (`#101820` background, `#192A32` cards, `#10B981` emerald accent), responsive grid layouts (`1440px`, `1024px`, `768px`, `375px`, `320px`), hover/transition animations, and accessible focus states.
- `script.js` — Interactive Monthly/Yearly pricing toggle, mobile hamburger menu, FAQ accordion, smooth anchor scrolling, scroll-reveal observer, and plan-selection toast notifications.
- `README.md` — Project overview and local setup instructions.

## Implemented Features

1. **Responsive Navigation Bar**: Sticky header with `PRICEFLOW` brand mark, navigation links (`Home`, `Features`, `Pricing`, `FAQ`, `Contact`), `Get Started` CTA, and an accessible mobile hamburger menu.
2. **Hero Section**: Eyebrow badge (`TRANSPARENT PRICING`), clear headline, subtitle, and supporting tagline.
3. **Three Subscription Plans**:
   - **Starter** (`₹0 / month` or `₹0 / year`)
   - **Professional** (`₹499 / month` or `₹4,790 / year`) — Visually elevated with an emerald border, subtle glow, and `MOST POPULAR` badge.
   - **Enterprise** (`₹999 / month` or `₹9,590 / year`)
4. **Monthly / Yearly Billing Toggle**: Smoothly switches between Monthly and Yearly pricing with a `Save 20%` badge and updated billing period labels.
5. **Additional Features Section**: Three highlight cards (`Secure Payments`, `Flexible Plans`, `Dedicated Support`) with inline SVG icons.
6. **Interactive FAQ Accordion**: Expandable and collapsible questions with smooth CSS Grid height transitions and `aria-expanded` attributes.
7. **Call-to-Action & Footer**: Smooth scroll back to plans (`Explore Plans`), quick links, contact button, and copyright notice (`© 2026 PriceFlow. All rights reserved.`).
8. **Interactive Feedback**: Clicking any plan button displays a toast notification confirming the chosen plan and billing cycle.

## Running Locally

Start any lightweight local static server from the project directory:

### Option 1: Python
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Node.js (`npx serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open `index.html` in VS Code and click **Go Live**.
