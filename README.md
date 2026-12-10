# CROPGENIUS 360 — Hackathon MVP

## Run
1. Extract the ZIP.
2. Open `CROPGENIUS_360/index.html` in a modern browser.
3. Internet is required for the live weather lookup and satellite imagery preview. FarmTwin and calculators work locally.

## Features in this demo
- FarmTwin: scenario comparison using clearly labelled illustrative calculations.
- WeatherShield: live location lookup and 3-day forecast using Open-Meteo (no API key).
- Satellite FarmView: Esri World Imagery basemap preview centered on entered coordinates.
- Crop Doctor: leaf-photo preview plus symptom-guided observation checklist. It is NOT a trained image classifier and does not diagnose.
- MandiLens: sample market-price comparison values for interface demonstration only. Values are fabricated, not current mandi prices.
- SoilSense, CropCalendar, ProfitPredict and multilingual dashboard.

## Important limitations
This is a hackathon prototype, not a validated agronomy product. Satellite view is imagery only: no NDVI, crop-stress classification, field boundary or change detection. MandiLens requires a verified official market-data feed before showing real prices. Crop Doctor requires a validated crop-disease model and expert-reviewed output before any disease prediction. FarmTwin numbers are illustrative and must not be treated as farm prescriptions.

## Data services
- Weather/geocoding: Open-Meteo API.
- Satellite basemap: Esri World Imagery ArcGIS MapServer export.
- Official market reference portal: https://agmarknet.gov.in/
