"""Spatial QA/QC validator for GeoJSON parcel/utility datasets.

Uses GeoPandas (with full geometry validity and CRS checks) when installed,
and falls back to Python's standard library so the demo runs anywhere.
"""

from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

REQUIRED_FIELDS = ("parcel_id", "land_use", "zone_code", "area_sqm")


def validate_geojson(path: Path) -> dict:
    """Return a QA/QC summary dict with detected schema, ID, and geometry issues."""
    issues: list[str] = []

    try:
        import geopandas as gpd  # type: ignore

        gdf = gpd.read_file(path)
        total = len(gdf)
        if gdf.crs is None:
            issues.append("Dataset is missing a CRS definition.")
        for col in REQUIRED_FIELDS:
            if col not in gdf.columns:
                issues.append(f"Missing required field: {col}")
                continue
            missing = int(gdf[col].isna().sum())
            if missing:
                issues.append(f"{missing} feature(s) missing '{col}'.")
        dups = [k for k, v in Counter(gdf["parcel_id"].dropna()).items() if v > 1]
        for dup in dups:
            issues.append(f"Duplicate parcel_id: {dup}")
        empty_geom = int(gdf.geometry.isna().sum() + gdf.geometry.is_empty.sum())
        if empty_geom:
            issues.append(f"{empty_geom} feature(s) have empty/null geometry.")
        invalid_geom = int((~gdf.geometry.is_valid).sum())
        if invalid_geom:
            issues.append(f"{invalid_geom} feature(s) have invalid geometry.")
        engine = "geopandas"
    except ImportError:
        # shortcut: stdlib fallback skips topology/is_valid checks; install geopandas for full geometry validation
        data = json.loads(path.read_text(encoding="utf-8"))
        features = data.get("features", [])
        total = len(features)
        if "crs" not in data:
            issues.append("Dataset is missing a top-level CRS definition.")
        ids = []
        for idx, feat in enumerate(features):
            props = feat.get("properties") or {}
            geom = feat.get("geometry")
            if not geom or not geom.get("coordinates"):
                issues.append(f"Feature #{idx} has empty/null geometry.")
            for col in REQUIRED_FIELDS:
                if props.get(col) in (None, ""):
                    issues.append(f"Feature #{idx} missing '{col}'.")
            if props.get("parcel_id"):
                ids.append(props["parcel_id"])
        for dup, count in Counter(ids).items():
            if count > 1:
                issues.append(f"Duplicate parcel_id: {dup} ({count} occurrences)")
        engine = "stdlib-json"

    return {
        "file": str(path),
        "engine": engine,
        "total_features": total,
        "issue_count": len(issues),
        "issues": issues,
    }


def main() -> int:
    args = sys.argv[1:]
    self_test = "--self-test" in args
    target = Path(__file__).resolve().parent.parent / "data" / "sample_parcels.geojson"
    for arg in args:
        if not arg.startswith("-"):
            target = Path(arg)

    report = validate_geojson(target)
    print(f"QA/QC Engine: {report['engine']} | Features: {report['total_features']} | Issues: {report['issue_count']}")
    for item in report["issues"]:
        print(f"  - {item}")

    if self_test:
        assert report["total_features"] == 5, f"Expected 5 features, got {report['total_features']}"
        assert report["issue_count"] >= 2, f"Expected >=2 seeded issues, got {report['issue_count']}"
        assert any("zone_code" in msg for msg in report["issues"]), "Missing zone_code issue not detected"
        assert any("PRC-1002" in msg for msg in report["issues"]), "Duplicate PRC-1002 not detected"
        print("Self-test passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
