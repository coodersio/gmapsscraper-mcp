"""Search Google Maps businesses with the GMapsScraper REST API."""
import os

import requests

resp = requests.get(
    "https://gmapsscraper.app/api/v1/search",
    headers={"X-API-Key": os.environ.get("GMAPSSCRAPER_API_KEY", "demo")},
    params={"query": "dentists in Austin, TX", "limit": 20},
    timeout=60,
)
resp.raise_for_status()
for place in resp.json()["results"]:
    print(place["name"], place["phone"], place["place_id"])
