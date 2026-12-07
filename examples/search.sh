#!/bin/sh
# Search Google Maps businesses with the REST API. Replace demo with your API key.
curl -G https://gmapsscraper.app/api/v1/search \
  -H "X-API-Key: ${GMAPSSCRAPER_API_KEY:-demo}" \
  --data-urlencode "query=dentists in Austin, TX" \
  -d limit=20
