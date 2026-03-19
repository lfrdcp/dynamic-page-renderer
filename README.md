# Dynamic Page Renderer

A Next.js App Router project that renders pages dynamically from a JSON data source, mimicking a Headless CMS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🧪 Run Tests

```bash
npm test
```

## 🐳 Docker

```bash
# Build and run
docker-compose up --build

# Stop
docker-compose down
```

## 📁 Project Structure

```
├── app/
│   ├── layout.jsx        # Root layout
│   ├── page.jsx          # Entry point — loads data.json
│   └── globals.css       # Global styles
├── components/
│   ├── PageBuilder.jsx   # Core renderer with registry + fallback
│   └── blocks/
│       ├── HeroBlock.jsx
│       ├── FeaturesBlock.jsx
│       └── PricingBlock.jsx
├── data/
│   └── data.json         # Headless CMS mock
├── __tests__/
│   └── PageBuilder.test.jsx
├── Dockerfile
├── docker-compose.yml
└── PROMPT_LOG.md         # AI usage log
```

## 🧠 AI Twist

The `PageBuilder` uses a **registry pattern** — unknown component types (e.g., `slider`, `carousel`) are handled gracefully by an `UnknownBlock` fallback, preventing runtime crashes.

Unit tests were generated with Claude to cover:
- Known blocks rendering correctly
- Unknown types not crashing the app
- Edge cases (empty data, null types, etc.)

## 🤖 AI Tools Used

- **Claude** — Architecture design, test generation, Docker config

See [PROMPT_LOG.md](./PROMPT_LOG.md) for full details.
