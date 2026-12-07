# Kerala Crunch: 3D D2C Snack Brand Website

An immersive brand and ordering website for a Kerala banana chips label. It has an interactive 3D chip pack, a **Crunch Lab** where visitors spin and break a chip in 3D, scroll-driven storytelling, and a basket that sends the order straight to WhatsApp.

🔗 Project page: [amitprajapati.co.in/projects/kerala-crunch](https://amitprajapati.co.in/projects/kerala-crunch)

> **Note:** Kerala Crunch is a concept brand. The brand name, prices and reviews are placeholders.

![Kerala Crunch: 3D hero, flavours, WhatsApp ordering and mobile](https://amitprajapati.co.in/images/projects/kerala-crunch/thumbnail.webp)

## Screenshots

### Brand & story

| Hero | Story |
| --- | --- |
| ![3D hero with chip pack](https://amitprajapati.co.in/images/projects/kerala-crunch/hero.webp) | ![Brand story](https://amitprajapati.co.in/images/projects/kerala-crunch/story.webp) |

| Farm-to-pack process | Heritage |
| --- | --- |
| ![Farm-to-pack process](https://amitprajapati.co.in/images/projects/kerala-crunch/process.webp) | ![Parallax Kathakali heritage scene](https://amitprajapati.co.in/images/projects/kerala-crunch/heritage.webp) |

| Crunch Lab | Gallery |
| --- | --- |
| ![Crunch Lab 3D chip](https://amitprajapati.co.in/images/projects/kerala-crunch/crunch-lab.webp) | ![Photo gallery](https://amitprajapati.co.in/images/projects/kerala-crunch/gallery.webp) |

### Flavours & ordering

| Flavours | Reviews |
| --- | --- |
| ![Flavour cards](https://amitprajapati.co.in/images/projects/kerala-crunch/flavours.webp) | ![Customer reviews](https://amitprajapati.co.in/images/projects/kerala-crunch/reviews.webp) |

| WhatsApp order |
| --- |
| ![WhatsApp ordering basket](https://amitprajapati.co.in/images/projects/kerala-crunch/order.webp) |

### Mobile

<p align="center">
  <img src="https://amitprajapati.co.in/images/projects/kerala-crunch/mobile.webp" alt="Mobile layout" width="360" />
</p>

## Overview

A ready-to-launch direct-to-consumer (D2C) website for a food or snack brand.

- **3D hero:** a real-time 3D chip pack built with Three.js and React Three Fiber, with chips falling around it.
- **Procedural pack art:** every pack design is drawn in code on a canvas from a single brand config. Change the name, colours or flavours and the whole site restyles, packs included.
- **Scroll storytelling:** brand story, a farm-to-pack process, flavour cards that tilt in 3D, animated stats and a parallax Kathakali heritage scene.
- **Crunch Lab:** drag to spin a 3D chip, click to break it with a crunch.
- **WhatsApp ordering:** customers choose quantities per flavour and send the order to WhatsApp, so a small brand can sell without a payment gateway.
- **Premium feel:** Lenis smooth scrolling, GSAP and Motion animations, a custom cursor and a page loader. Responsive down to small phones.

## Key features

1. Real-time 3D hero with falling chips (Three.js / React Three Fiber)
2. Canvas-drawn pack artwork: one config restyles every pack and page
3. Crunch Lab: spin, break, and a crunch counter
4. Flavour cards that tilt in 3D on hover, showing price, weight and heat level
5. WhatsApp ordering: pick quantities in the basket and send in one tap, no payment gateway needed
6. Scroll storytelling: brand story, horizontal farm-to-pack process, animated stats, parallax heritage scene
7. Lenis, GSAP and Motion animations, custom cursor, page loader, scroll progress
8. Fully responsive, from desktop to small phones
9. Easy to rebrand for food, snacks, sweets or spices

## Tech stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber / Drei · GSAP · Motion · Lenis

## Getting started

```bash
npm install
npm run dev                  # http://localhost:5002
npm run build && npm start   # production on port 5002
npm run lint
```

## Project structure

- `src/lib/site.ts`: brand name, flavours, prices, copy, reviews, WhatsApp number. **Edit this first.**
- `src/lib/packArt.ts`: draws the chip-pack artwork in code (used for the 3D pack and the flavour cards).
- `src/components/three/`: 3D scenes (hero pack with floating chips, Crunch Lab breakable chip).
- `src/components/sections/`: page sections in scroll order.
- `src/components/Cart.tsx`: basket and WhatsApp order flow.
- `public/images/`: photos from Wikimedia Commons (CC BY / CC BY-SA). Credits are shown in the footer; keep them if you keep the photos.

## FAQ

**How do customers order?**
They pick quantities in the basket and tap "Order on WhatsApp". WhatsApp opens with the order and total filled in. Online payments can be added on request.

**Is it fast on mobile with 3D?**
Yes. The 3D scenes load lazily, pack textures are drawn in code instead of heavy images, and the layout is responsive.

**Can I get it for my own brand?**
Yes. Name, colours, flavours and packs all come from one config file. Use **Enquire** on the [project page](https://amitprajapati.co.in/projects/kerala-crunch) to ask for a version for your brand.

**Maintenance and support?**
Available as a paid add-on: hosting, updates, fixes, backups, and adding new flavours or products.

## Author

**Amit Prajapati & Co.** Full Stack Developer building high-performance web systems and fluid user interfaces.

- Website: [amitprajapati.co.in](https://amitprajapati.co.in)
- LinkedIn: [itsamitprajapati](https://www.linkedin.com/in/itsamitprajapati)
- GitHub: [isamitprajapati](https://github.com/isamitprajapati)
- YouTube: [Dynamic Coding with Amit](https://www.youtube.com/c/dynamiccodingwithamit)
- Email: [contact@amitprajapati.co.in](mailto:contact@amitprajapati.co.in)
