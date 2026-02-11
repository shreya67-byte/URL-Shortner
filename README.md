# URL Shortener

Production-style URL Shortener built with Node.js, Express and MongoDB. This repository contains a modular, production-minded backend implementing a short URL creation service with analytics, rate limiting, validation and basic security hardening.

**Tech**: Node.js, Express, MongoDB (Mongoose), nanoid, express-validator, express-rate-limit, Helmet, Morgan

**Project layout**

```
url-shortener/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── config/
│   └── app.js
├── server.js
├── .env.example
├── package.json
└── README.md
```

## Features

- Create short URLs (nanoid)
- Redirect to original URLs
- Prevent duplicate short codes and collisions
- Optional custom alias and expiry time
- Click counting and basic analytics (store click IP and user-agent)
- Input validation with `express-validator`
- Rate limiting with `express-rate-limit`
- Helmet security headers and Morgan logging
- Centralized error handling and 404 route

## Getting started (Local)

1. Copy the environment example and set your values:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Start MongoDB (local or remote) and update `MONGO_URI` in [.env.example](.env.example).

4. Run the app in development:

```bash
npm run dev
```

Or run production:

```bash
npm start
```

The server listens on the port defined by `PORT` (default `5000`).

## Environment variables

See [.env.example](.env.example) for the full list. Important values:

- `PORT` — server port
- `MONGO_URI` — MongoDB connection string
- `BASE_URL` — base URL used when returning a `shortUrl`
- `RATE_LIMIT_WINDOW_MINUTES` and `RATE_LIMIT_MAX_REQUESTS` — rate limiter config

## API Endpoints

Create short URL

- Endpoint: `POST /api/shorten`
- Body (JSON):

```
{
	"originalUrl": "https://example.com/page",
	"customAlias": "optionalalias",   // optional
	"expiresAt": "2026-12-31T23:59:59.000Z" // optional ISO8601
}
```

- Example response (201):

```
{
	"shortUrl": "http://localhost:5000/abc1234",
	"shortCode": "abc1234",
	"originalUrl": "https://example.com/page",
	"expiresAt": null
}
```

Redirect to original URL

- Endpoint: `GET /:shortCode`
- Behavior: Redirects (302) to the stored `originalUrl`. Increments clicks and records requester IP + user-agent.

Analytics / Stats

- Endpoint: `GET /api/stats/:shortCode`
- Response (200):

```
{
	"shortCode": "abc1234",
	"originalUrl": "https://example.com/page",
	"clicks": 10,
	"createdAt": "2026-01-01T00:00:00.000Z",
	"expiresAt": null,
	"clicksInfoCount": 10
}
```

## Example curl requests

Create a short URL:

```bash
curl -X POST http://localhost:5000/api/shorten \
	-H "Content-Type: application/json" \
	-d '{"originalUrl":"https://example.com"}'
```

Use short code to redirect (browser or curl):

```bash
curl -v http://localhost:5000/abc1234
```

Get stats:

```bash
curl http://localhost:5000/api/stats/abc1234
```

## Tests and verification

This scaffold does not include automated tests. To manually verify:

1. Start the server and MongoDB
2. Create a short URL with `/api/shorten`
3. Visit the returned `shortUrl` and confirm a redirect
4. Check `/api/stats/:shortCode` to confirm `clicks` increment

## Next steps / Options

- Add Dockerfile and docker-compose for containerized development
- Add authentication for protected analytics endpoints
- Add pagination/full click logs endpoint

If you'd like Docker files added, say so and I will scaffold them.
# URL Shortener

Production-style URL Shortener built with Node.js, Express and MongoDB.

## Features
- Create short URLs (nanoid)
- Redirect to original URLs
- Click counting and analytics
- Optional expiry and custom alias
- Input validation, rate limiting, helmet security, logging

## Setup
1. Copy `.env.example` to `.env` and set values.
2. Install dependencies:

```bash
npm install
```

3. Run locally:

```bash
npm run dev
```

## API
- POST `/api/shorten` - create short URL
- GET `/:shortCode` - redirect to original URL
- GET `/api/stats/:shortCode` - get stats

See code comments for more details.
