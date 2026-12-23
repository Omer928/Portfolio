import ndviBefore from '../assets/images/ndvi-before.jpg';
import ndviAfter from '../assets/images/ndvi-after.jpg';
import utilityBefore from '../assets/images/utility-before.jpg';
import utilityAfter from '../assets/images/utility-after.jpg';
import floodBefore from '../assets/images/flood-before.jpg';
import floodAfter from '../assets/images/flood-after.jpg';
import qaqcBefore from '../assets/images/qaqc-before.jpg';
import qaqcAfter from '../assets/images/qaqc-after.jpg';
import mineralBefore from '../assets/images/mineral-before.jpg';
import mineralAfter from '../assets/images/mineral-after.jpg';

export const profile = {
  name: 'Omer Abd El-Fatah Ahmed',
  shortName: 'Omer Abd El-Fatah',
  brandTag: '[OMER // GIS]',
  role: 'GIS Analyst & Geospatial Developer',
  location: 'Giza, Egypt',
  baseCoords: {
    lat: 30.0131,
    lng: 31.2089,
    elevation: 23,
  },
  availability: 'Available for GIS & Spatial Data Roles',
  headline: 'Turning Spatial Data Into Clear Decisions.',
  subtitle:
    'Mid-Level GIS Analyst with 3+ years of experience uniting GIS Analysis, Remote Sensing, Cartography, and Geospatial Automation — from PostGIS enterprise databases and Python/FME pipelines to interactive web mapping and GeoAI.',
  stats: [
    { value: '8+', label: 'End-to-End GIS Projects' },
    { value: '~40%', label: 'Manual Effort Automated' },
    { value: '98%', label: 'Spatial QA/QC Accuracy' },
    { value: '50K+', label: 'PostGIS Records Managed' },
  ],
  email: 'omarabdelfatah928@gmail.com',
  githubUsername: 'Omer928',
  githubUrl: 'https://github.com/Omer928',
  linkedinUrl: 'https://www.linkedin.com/in/omer-abd-el-fatah-8a492616',
  portfolioUrl: 'https://omer928.github.io/Portfolio/',
  cvUrl: './Omer_Abd_El_Fatah_GIS_CV.pdf',
};

export const navLinks = [
  { label: 'Map', href: '#map' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const projectCategories = [
  'All',
  'Remote Sensing',
  'Spatial Analysis',
  'Web GIS',
  'Python / Automation',
];

export const categoryColors = {
  'Remote Sensing': 'var(--accent-secondary)',
  'Spatial Analysis': 'var(--accent-highlight)',
  'Web GIS': 'var(--accent-primary)',
  'Python / Automation': 'var(--accent-highlight)',
};

export const projects = [
  {
    id: 'ndvi-crop-uhi',
    title: 'Agricultural NDVI & Urban Heat Island Analysis',
    category: 'Remote Sensing',
    locationName: 'Nile Delta & Giza Fringe, Egypt',
    coords: [30.5852, 31.11],
    zoom: 10,
    year: '2024',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    shortSummary:
      'Multi-temporal Sentinel-2 NDVI monitoring and thermal hotspot detection across irrigated agricultural parcels and encroaching urban corridors.',
    tags: ['Sentinel-2', 'NDVI / LST', 'PostGIS', 'GeoAI'],
    problemStatement:
      'Rapid urban encroachment along Egypt’s Nile Delta fringe stresses agricultural productivity and amplifies localized surface heat islands. Stakeholders needed a unified geospatial platform connecting satellite indices, environmental records, and field sensors for timely crop-health monitoring.',
    methodology: [
      'Ingested cloud-masked Sentinel-2 multispectral and thermal band time series to derive seasonal NDVI and Land Surface Temperature (LST) anomalies.',
      'Designed a normalized PostgreSQL/PostGIS schema fusing agricultural parcel polygons, environmental layers, and IoT sensor observations.',
      'Applied GeoAI classification workflows to automatically flag crop stress zones and delineate expanding impervious urban surfaces.',
      'Published interactive cartographic thematic layers enabling agronomists to prioritize field inspections across high-risk corridors.',
    ],
    findings: [
      { label: 'Data Sources Fused', value: '3+ Streams' },
      { label: 'Monitoring Index', value: 'NDVI + LST' },
      { label: 'Classification Mode', value: 'GeoAI Auto' },
      { label: 'Spatial Engine', value: 'PostGIS' },
    ],
    techStack: ['PostGIS', 'Sentinel-2', 'Google Earth Engine', 'GeoAI', 'Python', 'QGIS'],
    comparison: {
      beforeImage: ndviBefore,
      afterImage: ndviAfter,
      beforeLabel: 'True Color',
      afterLabel: 'NDVI & Thermal',
      caption:
        'Illustrative nadir comparison inspired by the sanitized Penta-B (Nahg DST) agricultural geospatial workflow: raw Sentinel-2 view vs. vegetation vigor and thermal heat zones.',
    },
    githubUrl: 'https://github.com/Omer928/Portfolio',
    liveUrl: 'https://omer928.github.io/Portfolio/',
    liveLabel: 'Portfolio Case Study',
  },
  {
    id: 'smart-city-utility-webgis',
    title: 'Smart City Utility Network & Real-Time Web GIS',
    category: 'Web GIS',
    locationName: 'Misk Smart City, Riyadh',
    coords: [24.7485, 46.578],
    zoom: 12,
    year: '2024',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    shortSummary:
      'End-to-end CAD-to-GIS utility network migration, topology validation, and live GeoServer web mapping supporting smart-city infrastructure monitoring.',
    tags: ['Utility Network', 'AutoCAD', 'GeoServer', 'PostGIS'],
    problemStatement:
      'Engineering utility drawings delivered as unattributed CAD files cannot support automated network tracing, outage isolation, or real-time web accessibility analysis. Operations teams needed clean, connected GIS layers published as live spatial services.',
    methodology: [
      'Translated multi-layer AutoCAD utility drawings into standardized geodatabase feature classes with strict domain and subtype attribution.',
      'Built ArcGIS Utility Network topology rules, snapping tolerances, and connectivity checks to eliminate dangling edges and orphan junctions.',
      'Migrated validated assets to PostgreSQL/PostGIS and authored spatial indexes for fast bounding-box and trace queries.',
      'Published WMS/WFS monitoring services through GeoServer and interactive web maps with service-area accessibility rings.',
    ],
    findings: [
      { label: 'Core Deliverables', value: 'CAD → GIS' },
      { label: 'Network Rules', value: 'Topology QA' },
      { label: 'Service Layer', value: 'GeoServer' },
      { label: 'Case Study', value: 'Misk Smart City' },
    ],
    techStack: ['AutoCAD', 'ArcGIS Pro', 'Utility Network', 'PostgreSQL / PostGIS', 'GeoServer', 'Leaflet'],
    comparison: {
      beforeImage: utilityBefore,
      afterImage: utilityAfter,
      beforeLabel: 'Raw CAD Layer',
      afterLabel: 'Live Utility GIS',
      caption:
        'Illustrative nadir comparison inspired by the sanitized Penta-B (Misk Smart City) project: raw CAD linework converted into traced trunk corridors, verified nodes, and service rings.',
    },
    githubUrl: 'https://github.com/Omer928/Portfolio',
    liveUrl: 'https://omer928.github.io/Portfolio/',
    liveLabel: 'View Architecture',
  },
  {
    id: 'coastal-flood-suitability',
    title: 'Coastal Flood Risk & Land Suitability Modeling',
    category: 'Spatial Analysis',
    locationName: 'Alexandria Coastal Basin, Egypt',
    coords: [31.2001, 29.9187],
    zoom: 11,
    year: '2023',
    accent: 'var(--accent-highlight)',
    accentSoft: 'var(--accent-highlight-soft)',
    shortSummary:
      'Multi-criteria coastal inundation suitability model integrating shaded DEM relief, watershed flow accumulation, and high-accuracy urban feature extraction.',
    tags: ['DEM / Hydrology', 'AHP Model', 'FME ETL', 'Drone QA/QC'],
    problemStatement:
      'Low-lying Mediterranean coastal districts face recurring storm-surge and localized drainage flooding. Identifying priority protection corridors required combining elevation modeling, flow accumulation, and accurate urban building/infrastructure footprints.',
    methodology: [
      'Processed shaded DEM bathymetry and coastal ridge elevation grids to delineate depressions, slopes, and natural drainage pathways.',
      'Digitized buildings, sunshades, and urban features from high-resolution imagery with AutoCAD/GIS and converted deliverables via FME ETL.',
      'Ran weighted multi-criteria overlay (elevation, distance to coast, flow accumulation, urban density) to classify inundation hazard tiers.',
      'Enforced structured attribute and geometry QA/QC across 500+ audited features per delivery to guarantee reliable planning outputs.',
    ],
    findings: [
      { label: 'Spatial Accuracy', value: '98%' },
      { label: 'Features Audited', value: '500+ / Project' },
      { label: 'ETL Pipeline', value: 'FME Automated' },
      { label: 'Model Output', value: 'Hazard Zones' },
    ],
    techStack: ['ArcGIS Pro', 'QGIS', 'FME', 'AutoCAD', 'Drone Imagery', 'Spatial QA/QC'],
    comparison: {
      beforeImage: floodBefore,
      afterImage: floodAfter,
      beforeLabel: 'Base DEM',
      afterLabel: 'Flood Risk Model',
      caption:
        'Illustrative nadir hazard comparison: grayscale shaded coastal DEM & harbor topography vs. modeled inundation sinks, surge zones, and drainage vectors.',
    },
    githubUrl: 'https://github.com/Omer928/Portfolio',
    liveUrl: 'https://omer928.github.io/Portfolio/',
    liveLabel: 'Methodology Notes',
  },
  {
    id: 'automated-qaqc-change-pipeline',
    title: 'Automated Spatial QA/QC & Change Detection Pipeline',
    category: 'Python / Automation',
    locationName: 'Giza Urban Corridor, Egypt',
    coords: [30.0112, 31.202],
    zoom: 15,
    year: '2025',
    accent: 'var(--accent-highlight)',
    accentSoft: 'var(--accent-highlight-soft)',
    shortSummary:
      'Reusable Python (GeoPandas / ArcPy) validation engine and SQL workflow suite catching schema gaps, duplicate IDs, and geometry defects — live parcels plotted on map.',
    tags: ['Python', 'GeoPandas', 'ArcPy', 'SQL'],
    problemStatement:
      'Manual inspection of parcel layers and multi-year urban change inventories consumes hours per delivery and risks missing duplicate IDs, missing zone codes, or invalid geometries before publication to enterprise databases.',
    methodology: [
      'Authored a reusable Python QA/QC validator (GeoPandas with zero-dependency stdlib JSON fallback) checking CRS presence, required fields, duplicates, and null/invalid geometry.',
      'Integrated ArcPy and ModelBuilder batch tools with SQL checks to standardize validation steps across incoming GeoJSON and geodatabase deliveries.',
      'Seeded synthetic Giza corridor parcels (`data/sample_parcels.geojson`) with deliberate anomalies (`PRC-1003` missing `zone_code`, duplicate `PRC-1002`) for reproducible self-testing.',
      'Reduced repetitive manual geoprocessing and database validation overhead by roughly 40% across recurring project workflows.',
    ],
    findings: [
      { label: 'Effort Saved', value: '~40%' },
      { label: 'Sample Dataset', value: '5 Parcels' },
      { label: 'Seeded Flags Caught', value: '2 Issues' },
      { label: 'Self-Test Status', value: 'Passing' },
    ],
    techStack: ['Python', 'GeoPandas', 'ArcPy', 'ModelBuilder', 'SQL', 'GeoJSON'],
    hasSampleGeoJson: true,
    comparison: {
      beforeImage: qaqcBefore,
      afterImage: qaqcAfter,
      beforeLabel: '2019 Baseline',
      afterLabel: '2025 QA Vector',
      caption:
        'Zoom into Giza on the map to inspect the 5 live sample_parcels.geojson polygons styled sage (Verified) and terracotta (Pending QA flags).',
    },
    githubUrl: 'https://github.com/Omer928/Portfolio/blob/main/scripts/qa_qc_validator.py',
    liveUrl: 'https://github.com/Omer928/Portfolio/blob/main/data/sample_parcels.geojson',
    liveLabel: 'Inspect Sample GeoJSON',
  },
  {
    id: 'eastern-desert-3d-mineral',
    title: '3D Geological Modeling & Multispectral Mineral Exploration',
    category: 'Remote Sensing',
    locationName: 'Eastern Desert Mineral Belt, Egypt',
    coords: [25.6872, 34.12],
    zoom: 9,
    year: '2023',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    shortSummary:
      'PostgreSQL spatial database administration (50,000+ records), Leapfrog 3D subsurface modeling, and Landsat alteration mapping supporting exploration targeting.',
    tags: ['Leapfrog 3D', 'PostgreSQL', 'Landsat', 'Structural GIS'],
    problemStatement:
      'Exploration geologists relied on disconnected drillhole tables, historical geological sheets, and raw satellite imagery, slowing subsurface correlation and target prioritization across rugged arid desert terrain.',
    methodology: [
      'Structured and administered a centralized PostgreSQL spatial database managing 50,000+ geological, collar, assay, and field-observation records.',
      'Constructed 10+ implicit 3D geological models in Leapfrog to visualize lithological contacts, fault geometry, and resource continuity.',
      'Applied multispectral satellite band ratios and lineament extraction to highlight iron-oxide gossan zones and clay alteration belts.',
      'Synthesized surface alteration targets with 3D structural models into clear exploration briefings for technical leadership.',
    ],
    findings: [
      { label: 'Spatial Records', value: '50,000+' },
      { label: '3D Models Built', value: '10+' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Focus', value: 'Exploration GIS' },
    ],
    techStack: ['Leapfrog 3D', 'PostgreSQL', 'Satellite Imagery', 'QGIS', 'ArcGIS Pro', 'Remote Sensing'],
    comparison: {
      beforeImage: mineralBefore,
      afterImage: mineralAfter,
      beforeLabel: 'Natural Color',
      afterLabel: 'Alteration Ratios',
      caption:
        'Illustrative Eastern Desert remote sensing composite: natural Landsat terrain vs. iron-oxide targets, clay alteration belts, and structural fault lineament traces.',
    },
    githubUrl: 'https://github.com/Omer928/Portfolio',
    liveUrl: 'https://omer928.github.io/Portfolio/',
    liveLabel: 'Explore Overview',
  },
];

export const techStackDomains = [
  {
    id: 'gis-cartography',
    title: 'GIS & Cartography',
    description:
      'Vector and raster analysis, network tracing, topology validation, interactive web cartography, and CAD-to-GIS translation.',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    span: 'md:col-span-7',
    skills: [
      { name: 'ArcGIS Pro', level: 'Core' },
      { name: 'QGIS', level: 'Core' },
      { name: 'ArcGIS Online / Exp. Builder', level: 'Core' },
      { name: 'Mapbox / Leaflet', level: 'Core' },
      { name: 'Utility Network & Topology', level: 'Core' },
      { name: 'AutoCAD', level: 'Applied' },
    ],
  },
  {
    id: 'programming-automation',
    title: 'Spatial Programming & Automation',
    description:
      'Repeatable geoprocessing scripts, automated QA/QC validation engines, SQL spatial queries, and ETL format interoperability.',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    span: 'md:col-span-5',
    skills: [
      { name: 'Python (GeoPandas, Rasterio, ArcPy)', level: 'Core' },
      { name: 'SQL / PostGIS', level: 'Core' },
      { name: 'FME ETL & ModelBuilder', level: 'Core' },
      { name: 'JavaScript', level: 'Applied' },
      { name: 'REST APIs / Power Query', level: 'Applied' },
    ],
  },
  {
    id: 'remote-sensing',
    title: 'Remote Sensing & Imagery',
    description:
      'Multispectral indices, drone feature extraction, GeoAI workflows, and 3D subsurface geological modeling.',
    accent: 'var(--accent-highlight)',
    accentSoft: 'var(--accent-highlight-soft)',
    span: 'md:col-span-5',
    skills: [
      { name: 'Sentinel-2 / Landsat', level: 'Core' },
      { name: 'LiDAR & Drone Imagery', level: 'Core' },
      { name: 'Leapfrog 3D', level: 'Core' },
      { name: 'Google Earth Engine', level: 'Applied' },
      { name: 'ENVI / ERDAS', level: 'Applied' },
      { name: 'GeoAI Feature Detection', level: 'Applied' },
    ],
  },
  {
    id: 'data-deployment',
    title: 'Data & Deployment',
    description:
      'Enterprise geodatabases, map server publishing, mobile field collection, version control, and executive BI dashboards.',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    span: 'md:col-span-7',
    skills: [
      { name: 'PostgreSQL / PostGIS', level: 'Core' },
      { name: 'GeoServer & ArcGIS Server', level: 'Core' },
      { name: 'Field Maps & Survey123', level: 'Core' },
      { name: 'Git / GitHub', level: 'Core' },
      { name: 'Power BI / Tableau', level: 'Applied' },
      { name: 'Docker', level: 'Applied' },
    ],
  },
];

export const timeline = [
  {
    id: 'exp-penta-b',
    type: 'Experience',
    period: '2023 – Present',
    title: 'GIS Analyst — Enterprise Platforms & Automation',
    organization: 'Penta-B (Sanitized Case Studies: Nahg DST & Misk Smart City)',
    location: 'Cairo / Remote',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    description:
      'Delivered end-to-end geospatial solutions spanning PostGIS agricultural/GeoAI platforms, smart-city Utility Network CAD-to-GIS migrations, GeoServer publishing, and Python/SQL automation pipelines.',
    highlights: ['~40% Effort Saved', '8+ End-to-End Projects', 'GeoServer & PostGIS'],
  },
  {
    id: 'exp-qaqc-drone',
    type: 'Experience',
    period: '2022 – 2023',
    title: 'GIS & Data QA/QC Specialist — Imagery & ETL',
    organization: 'Geospatial Mapping & Infrastructure Deliveries',
    location: 'Egypt',
    accent: 'var(--accent-highlight)',
    accentSoft: 'var(--accent-highlight-soft)',
    description:
      'Digitized buildings, sunshades, and urban features from high-resolution drone imagery using GIS and AutoCAD. Built FME ETL workflows and audited spatial integrity across deliverables.',
    highlights: ['98% Spatial Accuracy', '500+ QC Checks / Project', 'FME ETL'],
  },
  {
    id: 'edu-iti',
    type: 'Education',
    period: '02/2023 – 06/2023',
    title: 'GIS Track — Intensive Training Program',
    organization: 'Information Technology Institute (ITI)',
    location: 'Cairo, Egypt',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    description:
      'Specialized track covering enterprise geodatabases, PostgreSQL/PostGIS, web & mobile GIS application development, ArcPy automation, and spatial server administration.',
    highlights: ['Enterprise GIS', 'Web & Mobile GIS', 'Spatial Databases'],
  },
  {
    id: 'exp-mining-3d',
    type: 'Experience',
    period: '2020 – 2022',
    title: 'Geospatial & 3D Geological Modeling Analyst',
    organization: 'Mineral Exploration & Subsurface Database Projects',
    location: 'Eastern Desert / Cairo',
    accent: 'var(--accent-secondary)',
    accentSoft: 'var(--accent-secondary-soft)',
    description:
      'Administered PostgreSQL databases holding tens of thousands of spatial records, constructed Leapfrog 3D geological models, and interpreted multispectral satellite imagery for target generation.',
    highlights: ['50,000+ Spatial Records', '10+ Leapfrog 3D Models', 'Satellite Analysis'],
  },
  {
    id: 'edu-cairo',
    type: 'Education',
    period: '09/2016 – 06/2020',
    title: 'B.Sc. in Earth Science',
    organization: 'Cairo University',
    location: 'Giza, Egypt',
    accent: 'var(--accent-primary)',
    accentSoft: 'var(--accent-primary-soft)',
    description:
      'Foundational training in geology, structural terrain mapping, remote sensing interpretation, stratigraphy, and earth-observation analysis.',
    highlights: ['Earth Science', 'Remote Sensing', 'Terrain Mapping'],
  },
];

export const certifications = [
  {
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    category: 'Leadership & Problem Solving',
  },
  {
    title: 'Imagery in Action (MOOC)',
    issuer: 'Esri',
    category: 'Remote Sensing',
  },
  {
    title: 'Cartography (MOOC)',
    issuer: 'Esri',
    category: 'Cartographic Design',
  },
  {
    title: 'Going Places with Spatial Analysis (MOOC)',
    issuer: 'Esri',
    category: 'Spatial Modeling',
  },
  {
    title: 'Python Bootcamp',
    issuer: 'Python Programming',
    category: 'Automation',
  },
];

export const repoDescriptionOverrides = {
  Portfolio:
    'Interactive cartographic GIS Analyst portfolio featuring a theme-synced Leaflet study-area map, Before/After satellite comparison sliders, and a runnable Python GeoJSON QA/QC validator.',
  Test:
    'Geospatial Python experiments, quick prototypes, and scripting sandbox for testing spatial workflows.',
};

export const fallbackRepos = [
  {
    id: 'fallback-portfolio',
    name: 'Portfolio',
    description: repoDescriptionOverrides.Portfolio,
    html_url: 'https://github.com/Omer928/Portfolio',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-12-23T10:39:57Z',
  },
  {
    id: 'fallback-test',
    name: 'Test',
    description: repoDescriptionOverrides.Test,
    html_url: 'https://github.com/Omer928/Test',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    updated_at: '2026-07-13T13:58:19Z',
  },
];

export const languageColors = {
  Python: 'var(--accent-secondary)',
  JavaScript: 'var(--accent-primary)',
  TypeScript: 'var(--accent-primary)',
  HTML: 'var(--accent-highlight)',
  CSS: 'var(--accent-primary)',
  Jupyter: 'var(--accent-highlight)',
  'Jupyter Notebook': 'var(--accent-highlight)',
  SQL: 'var(--accent-secondary)',
  Shell: 'var(--text-secondary)',
};
