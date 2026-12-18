# Assessment 13 — Insurance Deployment

## Architecture
- **Frontend:** Vercel (`frontend/` Next.js 15 app) with Next.js rewrites proxying `/api/*` to the backend.
- **Backend:** Render Web Service (`backend/` Express.js API).
- **Analytics:** Render Web Service (`analytics/` FastAPI microservice).

## Deployment Steps
1. **Render:** Connect `https://github.com/Arpita-pixel904/insureCore-platform.git` → **New → Blueprint** → select `render.yaml` and deploy.
2. **Vercel:** Import the same repo → set **Root Directory** to `frontend`.
3. Add Environment Variable on Vercel:
   - `BACKEND_URL` = `https://<your-insurecore-backend>.onrender.com`
4. Click **Deploy** and verify `/health` and frontend routes.