# Cookie Heist

A tiny practice site for the Kalvium course **AI-Powered Full Stack Web Development**, Learning Unit "Headers, Cookies & JSON: What Rides Along With a Request".

Students log in with any name, find the `heist_session` cookie in DevTools, copy it, delete it, see themselves logged out, then paste it back and return. Nothing here is real: there is no database and no password.

Live: https://cookie-heist.vercel.app

## What it does

| Route | Method | What it does |
| --- | --- | --- |
| `/api/login` | POST | Takes `{ "name": "..." }`, replies with `Set-Cookie: heist_session=...` |
| `/api/me` | GET | Returns the name if a valid cookie came along, else `401` |
| `/api/restore` | POST | Takes `{ "value": "..." }`, checks it is a cookie this site signed, sets it again |
| `/api/logout` | POST | Clears the cookie |

The cookie is `HttpOnly; Secure; SameSite=Lax; Max-Age=3600`. Its value is the name plus an HMAC signature, so a changed value is rejected.

## Run it

It is plain static HTML plus Vercel serverless functions in `api/`.

```bash
npx vercel dev
```

Set `HEIST_SECRET` in the project settings to use your own signing secret. Without it a built-in practice secret is used, which is fine because nothing on this site is real.

## Deploy

```bash
npx vercel deploy --prod
```
