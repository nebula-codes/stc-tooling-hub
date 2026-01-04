# STC Operations Hub

A web application for Stellar Tech Corporation to retrieve and display Star Citizen economic, trading, and logistics data from the UEX Corp API, with optional Discord webhook integration.

## Features

- **Commodity Tracking**: Browse commodity prices across the verse
- **Location Browser**: Explore planets, moons, stations, and terminals
- **Vehicle Catalog**: View ships and ground vehicles with pricing
- **Mining Data**: Refinery information and mining yields
- **Discord Webhooks**: Send formatted data to Discord channels
- **Real-time Data**: Powered by UEX Corp API 2.0

## Tech Stack

### Backend
- Node.js + Express
- TypeScript
- Prisma + SQLite
- Rate limiting with Bottleneck
- In-memory caching

### Frontend
- React 18 + Vite
- TypeScript
- TanStack Query
- Zustand
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- UEX Corp API key ([Get one here](https://uexcorp.space/api/apps))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-org/stc-tooling-hub.git
cd stc-tooling-hub
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Configure backend environment:
```bash
cp .env.example .env
# Edit .env and add your UEX_API_KEY
```

4. Initialize the database:
```bash
npm run db:push
```

5. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

6. Configure frontend environment:
```bash
cp .env.example .env
```

### Running the Application

1. Start the backend (from `backend/` directory):
```bash
npm run dev
```

2. Start the frontend (from `frontend/` directory):
```bash
npm run dev
```

3. Open http://localhost:5173 in your browser

## Project Structure

```
stc-tooling-hub/
├── backend/
│   ├── src/
│   │   ├── clients/       # External API clients (UEX, Discord)
│   │   ├── config/        # Configuration and constants
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── routes/        # API route definitions
│   │   ├── services/      # Business logic
│   │   ├── types/         # TypeScript types
│   │   └── utils/         # Utilities
│   └── prisma/            # Database schema
│
├── frontend/
│   ├── src/
│   │   ├── api/           # API client layer
│   │   ├── components/    # React components
│   │   ├── hooks/         # React Query hooks
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand store
│   │   ├── styles/        # Global styles
│   │   └── types/         # TypeScript types
│   └── public/            # Static assets
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/commodities` | List commodities |
| GET | `/api/commodities/prices` | Commodity prices |
| GET | `/api/locations` | List locations |
| GET | `/api/vehicles` | List vehicles |
| GET | `/api/mining/refineries` | List refineries |
| GET | `/api/webhooks` | List webhook configs |
| POST | `/api/webhooks` | Create webhook |
| POST | `/api/webhooks/:id/test` | Test webhook |

## Environment Variables

### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `UEX_API_BASE_URL` | UEX API base URL | `https://api.uexcorp.uk/2.0/` |
| `UEX_API_KEY` | Your UEX API bearer token | Required |
| `DATABASE_URL` | SQLite database path | `file:./data/stc-hub.db` |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:5173` |

### Frontend

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `/api` |

## Rate Limits

- UEX API: 10 requests per minute (enforced by backend)
- Caching is used to minimize API calls

## License

Private - Stellar Tech Corporation

## Acknowledgments

- Data provided by [UEX Corp](https://uexcorp.space)
- Built for the Star Citizen community
