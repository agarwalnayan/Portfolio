# Nayan Agarwal – Portfolio (MERN)

React + Vite + React Three Fiber + Framer Motion client, Express + MongoDB server.

## Run
```bash
npm run install:all
cp server/.env.example server/.env      # optional: add MONGODB_URI
npm run seed                            # optional: load projects into MongoDB
npm run dev                             # client :5173, API :5000
```
Without MongoDB everything still works: the API serves `server/data/projects.json`, and the contact form shows an email fallback.

## Production
`npm run build && npm start` serves the built client from Express. Or deploy `client/` to Vercel/Netlify and `server/` to Render/Railway, with `CLIENT_ORIGIN` set on the server.

## Edit content
- Projects: `server/data/projects.json` (copy to `client/src/data/projects.json` for the offline fallback, then `npm run seed`).
- Skills, About, Beyond the code, Moments: `client/src/data/content.json`. Photos live in `client/public/img`.
- CV: replace `client/public/Nayan_Agarwal_CV.pdf`.

## Notes
- The 3D scene (`client/src/Scene.jsx`) is one canvas: a particle tunnel plus five wireframe solids the camera flies through as you scroll. It uses fewer particles on small screens and renders a single still frame with reduced motion.
- Before pushing the repo public, check your other repositories for committed `.env` files and the default admin password fallback in Bug Hunter Arena.
