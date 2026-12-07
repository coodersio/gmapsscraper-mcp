// Search Google Maps businesses with the GMapsScraper REST API (Node 18+).
const params = new URLSearchParams({query: 'dentists in Austin, TX', limit: '20'});
const res = await fetch(`https://gmapsscraper.app/api/v1/search?${params}`, {
  headers: {'X-API-Key': process.env.GMAPSSCRAPER_API_KEY ?? 'demo'},
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const {results} = await res.json();
for (const p of results) console.log(p.name, p.phone, p.place_id);
