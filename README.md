<div align="center">

<a href="https://rezas44.github.io"><img src="public/social.jpg" alt="Shamim Reza, next to a solar cell drawn as three separate layers" width="820"></a>

# Shamim Reza

**Semiconductor devices, photovoltaics and VLSI**

[![Visit the site](https://img.shields.io/badge/Visit-rezas44.github.io-cba6f7?style=for-the-badge&labelColor=1e1e2e)](https://rezas44.github.io)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Message_me-f5c2e7?style=for-the-badge&labelColor=1e1e2e)](https://www.linkedin.com/in/shamim-reza-b98b37220)
[![ORCID](https://img.shields.io/badge/ORCID-Publications-fab387?style=for-the-badge&labelColor=1e1e2e&logo=orcid&logoColor=fab387)](https://orcid.org/0009-0008-2695-3420)

[![Deploy](https://github.com/rezas44/rezas44.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/rezas44/rezas44.github.io/actions/workflows/deploy.yml)

</div>

The source of my portfolio: one page about my research on simulated perovskite solar cells, my projects and my background.

## ✨ What's in it

- 🔬 **A solar cell that opens as you scroll.** It shows the three absorber layers from my journal paper, with their thicknesses in proportion. It is drawn with CSS only.
- 🃏 **Stacking glass cards**, moved by the browser's own scroll animations.
- 🌗 **Light and dark themes** based on [Catppuccin](https://catppuccin.com). The page follows your system until you choose.
- ♿ **Made for everyone.** Keyboard friendly, readable contrast, and still when you ask for reduced motion.
- 🔒 **Private.** No trackers, no cookies, and nothing loaded from other sites.

## 🛠️ Run it yourself

You need [Node.js](https://nodejs.org) 22.23.4 or newer.

```sh
git clone https://github.com/rezas44/rezas44.github.io.git
cd rezas44.github.io
npm ci
npm run dev
```

Then open http://localhost:4321.

## 🗂️ Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/index.astro` | The page: text, styles and the small script |
| `src/components/Cell.astro` | The solar cell |
| `src/pages/404.astro` | The "page not found" page |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every push to `main` |

## 🙏 Credits

Built with [Astro](https://astro.build). Fonts: [Funnel Display and Funnel Sans](https://github.com/Dicotype/Funnel), under the SIL Open Font License.
