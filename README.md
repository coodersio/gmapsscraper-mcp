# GMapsScraper MCP Server: Google Maps business data for AI assistants

Search Google Maps businesses, cover whole cities, look up Place IDs and pull emails from business websites, straight from Claude, Cursor, VS Code or any MCP client. This is the hosted MCP server of [GMapsScraper](https://gmapsscraper.app/), a Google Maps scraper. Nothing to install: point your client at the endpoint below.

- **Endpoint:** `https://gmapsscraper.app/mcp`
- **Transport:** Streamable HTTP (stateless JSON-RPC, protocol `2025-06-18`)
- **Auth:** your GMapsScraper API key as a Bearer token. Use `demo` to try it with sample data.
- **Docs:** https://gmapsscraper.app/mcp-server/

Not affiliated with Google LLC. Google Maps is a trademark of Google LLC.

## Tools

| Tool | What it does | Counts as |
|---|---|---|
| `search_google_maps` | Businesses for a keyword and place, up to 120, with filters by website, phone, rating, category and closed status | One result per business returned |
| `start_area_search` | Covers a whole city, county or postcode in the background, up to 5,000 businesses | One result per business returned |
| `get_search_job` | Progress and results of an area search | Free |
| `get_place` | Every field for one Place ID | One result |
| `find_place_id` | Place ID, CID, coordinates and address from a name, Maps link or Place ID | One result on paid plans; 5 a day free |
| `extract_emails` | Email addresses published on one web page | One result on paid plans; a daily allowance on Free |

Every business has the same 23 fields as the REST API and the CSV exports: name, category, address parts, phone, website, rating, review count, opening hours, coordinates, Place ID, CID and Google Maps link, plus website emails on paid plans.

## Get an API key

Sign up at [gmapsscraper.app](https://gmapsscraper.app/account/signup/) and create a key in the [account dashboard](https://gmapsscraper.app/account/dashboard/). The free plan includes a key for 1,000 results a month. Replace `YOUR_API_KEY` below with it, or use `demo` first: `search_google_maps`, `get_place` and `find_place_id` then return fixed sample data and charge nothing.

## Connect your client

### Claude Code

```bash
claude mcp add --transport http gmapsscraper https://gmapsscraper.app/mcp \
  --header "Authorization: Bearer YOUR_API_KEY"
```

### Cursor

In `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "gmapsscraper": {
      "url": "https://gmapsscraper.app/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

### VS Code

In `.vscode/mcp.json`:

```json
{
  "servers": {
    "gmapsscraper": {
      "type": "http",
      "url": "https://gmapsscraper.app/mcp",
      "headers": { "Authorization": "Bearer YOUR_API_KEY" }
    }
  }
}
```

### Claude Desktop

Claude Desktop reaches remote servers through the `mcp-remote` bridge (needs Node.js). In `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "gmapsscraper": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://gmapsscraper.app/mcp",
               "--header", "Authorization: Bearer YOUR_API_KEY"]
    }
  }
}
```

### Clients that only take a URL

Put the key in the address: `https://gmapsscraper.app/mcp?key=YOUR_API_KEY`. Treat that URL like a password and rotate the key in your dashboard if it leaks.

## What to ask

- "Find 50 dentists in Austin, TX without a website and put them in a table with phone numbers."
- "Search every coffee shop in Boise, ID rated at least 4.5 and tell me when the search is done."
- "Get the Place ID for Franklin Barbecue in Austin."
- "Look up the emails on the contact pages of these five websites."

## Pricing and limits

There is no separate MCP plan. Tool calls use the same monthly allowance as the web app and the REST API: 1,000 results free, then $19 for 30,000, $49 for 120,000 and $149 for 600,000 a month ([pricing](https://gmapsscraper.app/pricing/)). Empty searches, failed calls and businesses removed by a filter cost nothing. Each plan allows a set number of requests at a time (1 on Free, 5 on Starter, 10 on Pro, 20 on Business), shared with the REST API.

## REST API

The same data is available over REST; see [examples/](examples/) and the [API docs](https://gmapsscraper.app/api/).

```bash
curl -G https://gmapsscraper.app/api/v1/search \
  -H "X-API-Key: demo" \
  --data-urlencode "query=dentists in Austin, TX" \
  -d limit=20
```

## Support

support@gmapsscraper.app

## License

The examples and configuration in this repository are MIT licensed. The hosted service is covered by the [GMapsScraper terms](https://gmapsscraper.app/terms/).
