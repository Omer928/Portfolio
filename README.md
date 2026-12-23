# Omer Abd El-Fatah Ahmed — GIS Analyst Portfolio

Mid-Level GIS Analyst based in Giza, Egypt (**B.Sc. in Earth Science**, Cairo University | **GIS Track**, ITI) with 3+ years of experience delivering 8+ end-to-end geospatial projects across enterprise databases, Python automation, ETL interoperability, web/mobile GIS, remote sensing, and 3D modeling.

- **Email:** omarabdelfatah928@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/omer-abd-el-fatah-8a492616
- **GitHub Repo:** https://github.com/Omer928/Portfolio
- **Live Portfolio (GitHub Pages):** https://omer928.github.io/Portfolio/

## Tech Stack

- **GIS & Analysis:** ArcGIS Pro, QGIS, Utility Network, Topology & Network Tracing, Remote Sensing, GeoAI, Leapfrog 3D
- **Databases & QA/QC:** PostgreSQL / PostGIS, SQL, Geodatabase Design, Spatial QA/QC
- **Automation & ETL:** Python (`ArcPy`, `GeoPandas`), ModelBuilder, FME, REST APIs, Power Query
- **Web & Mobile GIS:** ArcGIS Online, ArcGIS Server, Experience Builder, GeoServer, Field Maps, Survey123, AutoCAD

## Repository Contents

| Path | Description |
|---|---|
| `index.html` | Zero-dependency, responsive GitHub Pages portfolio site (supports light/dark mode and project filtering) |
| `scripts/qa_qc_validator.py` | Reusable GeoJSON QA/QC checker (uses `geopandas` if installed, stdlib `json` fallback otherwise) |
| `data/sample_parcels.geojson` | Synthetic 5-feature sample dataset with intentionally seeded issues for QA/QC testing |

## Run the Spatial QA/QC Demo

```bash
python scripts/qa_qc_validator.py --self-test
```

The sample dataset includes a missing `zone_code` on `PRC-1003` and a duplicate `parcel_id` (`PRC-1002`), demonstrating automated schema and integrity checks.

## Publish on GitHub Pages

Once pushed to [Omer928/Portfolio](https://github.com/Omer928/Portfolio):

1. Open **Settings → Pages → Build and deployment** in GitHub.
2. Set **Source** to **Deploy from a branch**, select **`main` / `/ (root)`**, and click **Save**.
3. Your site will go live at **https://omer928.github.io/Portfolio/**.

*Note: All project summaries are sanitized case studies; no personal phone number or confidential client data is included in this repository.*
