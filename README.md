<div align="center">

# Bếp Hà Nội · Bún đậu mắm tôm

**A bilingual (English & Vietnamese) hand-illustrated culinary guide & interactive recipe.**  
*Explore Hà Nội's beloved bamboo-tray classic with crispy fried tofu, pressed rice noodles, fresh herbs, and whipped fermented shrimp paste.*

[![View Live](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-b53324?style=for-the-badge&logo=githubpages&logoColor=white)](https://marsbansiti.github.io/bep-ha-noi-bun-dau-mam-tom/)
[![License: MIT](https://img.shields.io/badge/License-MIT-d4a24c?style=for-the-badge)](LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Dependencies-0d4d3e?style=for-the-badge)](#running-locally)
[![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20VI-235347?style=for-the-badge)](#features)

<br />

<img src="screenshots/hero-tray.png" alt="Bếp Hà Nội — Bún đậu mắm tôm opening hero screen" width="100%" />

</div>

---

## ✨ Overview

**Bún đậu mắm tôm — Bếp Hà Nội** brings a slice of Hanoi's sidewalk culinary culture to the browser. Starting from an illustrated opening tray surrounded by drifting clouds and swallows, readers scroll through the street-side story, inspect every ingredient directly on an interactive bamboo *mẹt* tray with live portion scaling, follow a printable 5-step recipe, and listen to an original pentatonic plucked-string soundtrack synthesized in real time.

> **Open the live interactive site:** **[https://marsbansiti.github.io/bep-ha-noi-bun-dau-mam-tom/](https://marsbansiti.github.io/bep-ha-noi-bun-dau-mam-tom/)**

---

## 📸 Screenshots

| Story — A Seat on the Sidewalk | Interactive Bamboo Tray (`Serves 2–8`) |
| :---: | :---: |
| ![Story Section](screenshots/story-sidewalk.png) | ![Interactive Ingredients Tray](screenshots/interactive-ingredients.png) |
| *Illustrated Hanoi street-vendor scene & bilingual cultural introduction.* | *Click any `+` marker on the tray and scale servings dynamically.* |

| Step-by-Step Illustrated Recipe | Opening Hero & Scenery |
| :---: | :---: |
| ![Recipe Steps](screenshots/recipe-steps.png) | ![Hero Bamboo Tray](screenshots/hero-tray.png) |
| *Expandable 5-step cooking method with print-ready recipe formatting.* | *Animated clouds, swallows, sparkles, and bamboo tray centerpiece.* |

---

## 🌟 Features

- **Interactive Ingredient Tray:** Click hotspot markers directly on the illustrated *mẹt* bamboo tray (`Pressed rice noodles`, `Firm tofu`, `Boneless pork leg`, `Green rice patties`, `Cucumber`, `Perilla & Vietnamese balm`, `Shrimp paste dip`) to reveal preparation notes.
- **Dynamic Serving Scaler:** Adjust servings between **2, 4, 6, and 8** portions (`−` / `+`) and watch all ingredient weights and dip measurements recalculate automatically.
- **Instant Bilingual Toggle (`EN` / `VI`):** Switch every heading, ingredient, cooking step, aria label, and image alt text between English and Vietnamese with preference saved in `localStorage`.
- **Synthesized Web Audio Soundtrack:** Toggle an original looping pentatonic plucked-string melody with harmonic partials and gentle stereo delay generated via the Web Audio API.
- **Print-Friendly Layout & Recipe Notes:** Dedicated **Print recipe** button and allergy/reference dialog (`Bùi Thủy · VnExpress Cooking`, `Trường Saigontourist`, `FoodSafety.gov`).
- **Zero Dependencies & Offline-Ready:** Pure HTML, CSS, and vanilla JavaScript with local `.webp`/`.svg` artwork and bundled `.woff2` fonts.

---

## 🥢 Ingredients & Method Summary (Default: Serves 4)

| Ingredient | Vietnamese | Base Amount (Serves 4) |
| :--- | :--- | :--- |
| **Pressed rice noodles** | Bún lá | `800 g` |
| **Firm tofu** | Đậu phụ | `600 g` |
| **Boneless pork leg** | Thịt chân giò | `400 g` |
| **Green rice patties** | Chả cốm | `300 g` |
| **Cucumber** | Dưa chuột | `2 small` |
| **Perilla & Vietnamese balm** | Tía tô và kinh giới | `80 g` |
| **Shrimp paste dip** | Mắm tôm pha | `4 tbsp paste` (+ sugar, calamansi/lime, chili, oil) |

### 5-Step Method (~50 min)
1. **Simmer the pork** (*Luộc thịt chân giò*) — Simmer gently until tender and at least `63°C (145°F)`, rest, and slice thinly.
2. **Prepare the greens and noodles** (*Sơ chế rau và bún*) — Wash and dry herbs, slice cucumber diagonally, and cut *bún lá* into bite-sized squares.
3. **Whisk the mắm tôm** (*Pha mắm tôm*) — Simmer shrimp paste with oil, sugar, and water, then whisk with calamansi until foamy and top with fresh chili.
4. **Crisp the chả cốm** (*Rán chả cốm*) — Pan-fry cooked green rice patties 2–3 minutes per side until golden at the edges.
5. **Fry the tofu until golden** (*Rán đậu vàng giòn*) — Shallow-fry dried 3 cm tofu cubes in small batches until crisp and serve hot.

---

## 🚀 Running Locally

No package manager, bundler, or build step is required.

### Option 1: Open directly
Open [`index.html`](index.html) in Chrome, Edge, Firefox, or Safari.

### Option 2: Local HTTP server (recommended for local fonts)
```powershell
python -m http.server 8000 --bind 127.0.0.1
```
Then visit **[http://127.0.0.1:8000/](http://127.0.0.1:8000/)**.

---

## 📁 Project Structure

```text
Bun_Dau_Mam_Tom_V1_New_Hero/
├── .github/workflows/
│   └── deploy.yml          # GitHub Pages deployment workflow
├── assets/                 # Illustrated scenes (hero, pho, bep, com, met) & SVGs
├── fonts/                  # Local WOFF2 fonts (Anton, Be Vietnam Pro, Lobster) + licenses
├── screenshots/            # Captured desktop UI screenshots
├── app.js                  # Language toggle, dialogs, scroll progress & Web Audio synth
├── index.html              # Bilingual markup, SVG ornaments & sections
├── recipe.js               # Tray hotspot coordinates, portion scaler & cooking steps
├── style.css               # Editorial layout, animations, responsive & print styles
├── README.txt              # Original quick-start notes
├── LICENSE                 # MIT License
└── README.md               # Project documentation
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.  
Bundled fonts under `fonts/` retain their respective licenses (`anton-LICENSE.txt`, `be-vietnam-pro-LICENSE.txt`, `lobster-LICENSE.txt`).
