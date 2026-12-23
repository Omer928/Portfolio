# Omer Abd El-Fatah Ahmed — Interactive GIS Analyst Portfolio

Interactive editorial-cartography portfolio web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Leaflet**, configured for automatic deployment on **GitHub Pages** (`https://omer928.github.io/Portfolio/`).

- **Email:** omarabdelfatah928@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/omer-abd-el-fatah-8a492616
- **GitHub Repo:** https://github.com/Omer928/Portfolio
- **Live Portfolio (GitHub Pages):** https://omer928.github.io/Portfolio/

## Key Features

- **Editorial Cartographic Palette & Theme Toggle:** Matte **Dark Mode ("Basalt & Survey Ink")** and **Light Mode ("Archival Topographic Paper")** powered by semantic CSS variables with Cartographic Terracotta, Topographic Sage, Survey Brass, subtle paper grain, and `Space Grotesk` / `Inter` / `JetBrains Mono`.
- **Spatial Hero & Surveying HUD:** Mouse-parallax SVG topographic contours with terracotta index contours, interactive 3-layer isometric stack (*Satellite Imagery → Vector Polygons → Heatmap Analytics*), and a fixed bottom-left Coordinate HUD tracking cursor coordinates and scroll-linked zoom level.
- **Theme-Synced Interactive Leaflet Map:** Automatically switches between keyless **Esri World Dark Gray Canvas** (`World_Dark_Gray_Base` + `Reference`) and **Esri World Light Gray Canvas** (`World_Light_Gray_Base` + `Reference`) with warm sepia tile grading, crisp geometric survey pins, live `data/sample_parcels.geojson` overlay in Giza, smooth `flyTo` transitions, and domain filtering.
- **Case Study Modals & Before/After Slider:** GPU-accelerated `clip-path` comparison slider for inspecting satellite/DEM baselines against NDVI, flood hazard, utility network, QA/QC change detection, and mineral alteration overlays.
- **Scroll-Linked Experience Route & Live GitHub Feed:** Survey-brass route timeline powered by Framer Motion `useScroll` / `useTransform`, Bento-grid tech stack matrix (`Core` / `Applied`), live GitHub REST API showcase with static fallback, one-click email copy toast, and downloadable CV PDF.

## Customize Your Portfolio

All editable profile info, project study areas, coordinates, Before/After images, skills, timeline entries, certifications, and social links live in a single file:

- `src/data/portfolioData.js`

Replace `public/Omer_Abd_El_Fatah_GIS_CV.pdf` and assets inside `src/assets/images/` anytime without touching component code.

## Local Development

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Produce static GitHub Pages bundle in ./dist
npm run preview  # Preview the production build locally
```

## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy.yml` and sets `base: './'` in `vite.config.js` so relative asset paths work seamlessly on both `username.github.io` and `username.github.io/Portfolio/`.

1. Open **Settings → Pages → Build and deployment** in GitHub.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds `./dist` and publishes it automatically.

## Run the Spatial QA/QC Demo

The original Python validator and synthetic Giza GeoJSON dataset remain preserved in this repository and are plotted live on the interactive map:

```bash
python scripts/qa_qc_validator.py --self-test
```

The sample dataset includes a missing `zone_code` on `PRC-1003` and a duplicate `parcel_id` (`PRC-1002`), demonstrating automated schema and integrity checks.

## Repository Contents

| Path | Description |
|---|---|
| `src/data/portfolioData.js` | Centralized editable portfolio data (profile, map projects, skills, timeline, fallbacks) |
| `src/components/` | Modular React components (Navbar, HeroSection, SpatialMap, ProjectShowcase, BeforeAfterSlider, ProjectModal, TechStackSection, ExperienceTimeline, GitHubShowcase, ContactSection, CoordinateHUD) |
| `src/assets/images/` | Optimized, Vite-bundled Before/After remote sensing and GIS comparison imagery |
| `public/Omer_Abd_El_Fatah_GIS_CV.pdf` | Downloadable 1-page GIS Analyst resume |
| `.github/workflows/deploy.yml` | Automatic GitHub Pages CI/CD deployment workflow |
| `scripts/qa_qc_validator.py` | Reusable GeoJSON QA/QC checker (uses `geopandas` if installed, stdlib `json` fallback otherwise) |
| `data/sample_parcels.geojson` | Synthetic 5-feature sample dataset with intentionally seeded issues for QA/QC testing |

*Note: All project summaries are sanitized case studies; no personal phone number or confidential client data is included in this repository.*
