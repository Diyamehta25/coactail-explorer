# Deploy notes (Render / Vercel / Railway)

## Render
1. Push repo to GitHub.
2. Sign in to Render, click **New -> Web Service**, connect GitHub repo.
3. Set build command (usually `npm install`) and start command `npm start` or `npm run start`.
4. Add any environment variables (e.g., `PORT`, `NODE_ENV`) in Render's dashboard.

## Vercel
- Vercel prefers serverless functions. Put server code under `/api` or adapt your app for serverless.
- For a full Node server, consider Render or Railway as easier options.

## Railway
- Connect GitHub repo and follow Railway's deploy flow. Set env vars in Railway dashboard.
