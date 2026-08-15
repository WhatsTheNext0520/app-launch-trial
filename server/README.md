# ServiceHub API

Node/Express + Prisma + SQLite backend for the ServiceHub app.

## Run

```
npm install
npx prisma migrate dev   # first time only, creates prisma/dev.db
npm run dev               # http://localhost:4000
```

First launch: `GET /api/auth/bootstrap-status` reports whether an owner
account still needs to be created — the client's login screen handles this
automatically on first run.

Swapping to Postgres later only requires changing `DATABASE_URL` in `.env`
and `provider` in `prisma/schema.prisma`.
