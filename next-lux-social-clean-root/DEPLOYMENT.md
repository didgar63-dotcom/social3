

---

## Troubleshooting 404 on Vercel
1. Check **Build Logs**: Vercel Dashboard → Deployments → select deployment → View Build Logs.
   - Look for `ERR` / `npm ERR!` / `TypeError` / `SyntaxError` messages.
2. Reproduce locally:
   - `cp .env.example .env.local` and fill required env vars (at least NEXTAUTH_URL and JWT_SECRET for build)
   - `npm ci`
   - `npm run build`
3. If local build fails, copy the full error output and share it here.
4. Ensure Vercel detects the project as Next.js: adding `vercel.json` with `@vercel/next` builder (present in this repo) helps.
5. Verify branch: make sure you deployed the `main` branch or the branch configured in Vercel.
6. If the deployment succeeds but routes 404, hit `https://<your-deployment-url>/api/health` — it should return `{ok:true}`.

If you paste the build logs I will analyze and provide exact code fixes.
