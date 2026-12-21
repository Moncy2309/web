# HomeNest AI Support Copilot - Backend

Cloudflare Worker backend for the HomeNest AI Support Copilot application.

## Project Structure

```
backend/
  index.js     # Main Worker entry point
  wrangler.toml # Cloudflare Workers configuration
  package.json # Node.js dependencies
  README.md    # This file
  src/         # Additional source files (if needed)
```

## Setup & Configuration

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Set the following Cloudflare Secrets using `wrangler`:

```bash
# Airtable credentials (required for data operations)
wrangler secret put AIRTABLE_API_KEY
wrangler secret put AIRTABLE_BASE_ID
wrangler secret put AIRTABLE_ORDERS_TABLE    # default: "Orders"
wrangler secret put AIRTABLE_PRODUCTS_TABLE  # default: "Products"
wrangler secret put AIRTABLE_POLICIES_TABLE  # default: "Company Policies"
wrangler secret put AIRTABLE_SUPPORT_CASES_TABLE  # default: "Support Cases"

# Optional: AI model configuration
wrangler secret put GEMINI_API_KEY

# Optional: Application settings
wrangler secret put SUPPORT_EMAIL          # default: "support@homenestliving.example"
wrangler secret put SUPPORT_HOURS          # default: "Monday-Friday, 9 AM-6 PM Eastern Time"
```

### 3. Development

Run the Worker locally:

```bash
npm run dev
# or
npx wrangler dev
```

### 4. Deploy

Deploy to Cloudflare:

```bash
npm run deploy
# or
npx wrangler deploy
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/health` | Health check - returns service status |
| `GET /api/order-lookup?orderNumber=HN1001` | Look up order by order number |
| `GET /api/policy-search?query=shipping` | Search company policies |
| `GET /api/ai-chat?message=Hello&context={}` | AI chat with grounded responses |
| `GET /api/generate-reply?orderNumber=HN1001&issue=shipping` | Generate support reply |

## Security Notes

- Never commit API keys or secrets to the repository
- All secrets are managed via Cloudflare Secrets
- CORS is enabled for development; tighten for production
- Input validation is performed on all endpoints
- Airtable queries use filter formulas to prevent injection
- No automatic order modification or cancellation capabilities

## Free-Tier Considerations

- Cloudflare Workers Free Plan: Included
- Airtable Free Plan: Included (up to 1,200 records/view)
- AI model: Use Gemini API free tier or other free-tier providers
- No paid services or automatic billing enabled