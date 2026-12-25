# Nayan Agarwal – Portfolio (MERN)

React + Vite + React Three Fiber + Framer Motion client, Express + MongoDB server.

## 👋 About Me

Full-stack developer building responsive, performant web applications. I design, build, and deploy modern web experiences with the MERN stack, React Three Fiber, and Framer Motion.

Currently deploying projects at:
- **The Gift Shelf**: thegiftshelf.in
- **Alphabet Globe**: alphabet-globe.vercel.app
- **Dermaclick**: dermaclick.co.in
- **AstroPrianka**: astroprianka.in

## 🚀 Projects Overview

I've built the following projects showcasing a range of skills from MERN stack development to 3D web experiences and AI integration:

### 🎨 Featured Projects

| Project | Description | Tech Stack | Status |
|---------|-------------|------------|--------|
| **The Gift Shelf** | Full e-commerce platform with customer storefront, admin back office, payments and accounting | React, Vite, Node.js, Express, MongoDB Atlas, Cloudinary, Razorpay, JWT | [Live](https://thegiftshelf.in) 🌎 |
| **Alphabet Globe** | Interactive 3D alphabet globe controllable via webcam hand gestures | React, Three.js, React Three Fiber, MediaPipe Hands, Express | [Demo](https://alphabet-globe.vercel.app) · Shown to 300+ students |
| **ScoutPro AI** | AI-powered sports talent scouting - analyze player videos and generate scouting reports | React, Recharts, Node.js, MongoDB, Gemini API | Prototype in progress |
| **DHR Companion** | Offline-first guide for Darjeeling Himalayan Railway tourists | React, Vite, PWA, Geolocation API, Chrome on-device AI | Working prototype (local) |

### 📦 All Projects

1. **The Gift Shelf** - MERN e-commerce platform (live)
2. **Alphabet Globe** - 3D webcam-controlled globe
3. **ScoutPro AI** - AI video analysis platform
4. **DHR Companion** - Offline heritage companion app
5. **Team Task Tracker** - MERN team task manager with real-time features
6. **Bug Hunter Arena** - Timed debugging competition platform
7. **Dermaclick** - Cosmetic product showcase site
8. **AstroPrianka** - Astrologer website with WhatsApp integration

## 🛠 Tech Stack

- **Frontend**: React, Vite, React Three Fiber, Framer Motion, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB, Gemini API
- **Tools & Services**: Cloudinary, Razorpay, JWT, MediaPipe Hands, Vercel, Netlify

## 📦 Getting Started

```bash
npm run install:all
cp server/.env.example server/.env      # optional: add MONGODB_URI
npm run seed                            # load projects into MongoDB
npm run dev                             # client :5173, API :5000
```

## 🌐 Production

`npm run build && npm start` serves the built client from Express. Or deploy `client/` to Vercel/Netlify and `server/` to Render/Railway, with `CLIENT_ORIGIN` set on the server.

## ✏️ Editing Content

- **Projects**: `server/data/projects.json` (copy to `client/src/data/projects.json` for offline fallback, then `npm run seed`)
- **Skills, About, Beyond the code, Moments**: `client/src/data/content.json`. Photos live in `client/public/img`.
- **CV**: replace `client/public/Nayan_Agarwal_CV.pdf`.

## 📝 Notes

- The 3D scene (`client/src/Scene.jsx`) is one canvas: a particle tunnel plus five wireframe solids the camera flies through as you scroll. It uses fewer particles on small screens and renders a single still frame with reduced motion.
- Before pushing the repo public, check your other repositories for committed `.env` files and the default admin password fallback in Bug Hunter Arena.