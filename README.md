# Arpit Singh Yadav — Premium 3D Portfolio V2

> Ultra-premium full-stack portfolio with Three.js 3D backgrounds in every section,
> custom cursor, skeleton loaders, dark/light mode, Firebase backend, Cloudinary CDN,
> and a complete admin dashboard.

---

## Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Framework   | React 18 + Vite                        |
| 3D Engine   | Three.js + @react-three/fiber + drei   |
| Styling     | Bootstrap 5 + Custom Design System     |
| Animation   | Framer Motion + CSS Animations         |
| Backend     | Firebase (Firestore + Auth)            |
| Images      | Cloudinary CDN                         |
| Fonts       | Clash Display + Cabinet Grotesk + JetBrains Mono |

---

## Features

- **Custom Cursor** with lag-following ring and hover/click effects
- **Scroll To Top** button appears after scroll
- **Skeleton Loaders** shown while Firebase data loads (slow network friendly)
- **Dark / Light Mode** toggle in navbar, persisted to localStorage
- **Floating Pill Navbar** with active section detection
- **3D Hero** — Nebula particle field + DNA helix animation
- **3D About** — Morphing sphere + animated grid terrain
- **3D Education** — Constellation network nodes + connecting lines
- **3D Projects** — Floating wireframe geometric solids
- **3D Contact** — Animated wave terrain
- **Typewriter** hero role animation
- **Rotating photo ring** SVG in hero
- **Admin Dashboard** — Login, manage projects, view messages, update hero photo, setup guide
- **Firebase Realtime** — Projects and contacts sync live
- **Cloudinary Upload** — For project images and hero photo
- **Fully Responsive** — Mobile, tablet, desktop

---

## Quick Setup (5 minutes)

### 1. Install
```bash
npm install
```

### 2. Firebase Setup
Edit `src/firebase.js` — replace with your config from Firebase Console → Project Settings → Your Apps → Web:
```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  ...
};
```
Then in Firebase Console:
- Enable **Firestore Database** (production mode)
- Enable **Authentication → Email/Password**
- Create your admin user: Authentication → Users → Add User

### 3. Cloudinary Setup
Edit `src/cloudinary.js`:
```js
const CLOUD_NAME    = 'your_cloud_name';
const UPLOAD_PRESET = 'your_preset';   // Must be unsigned preset
```
In Cloudinary Dashboard → Settings → Upload → Add upload preset → Signing Mode: **Unsigned**

### 4. Personalize
| File | What to update |
|------|---------------|
| `src/components/HeroSection.jsx` | GitHub, LinkedIn, email links |
| `src/components/AboutSection.jsx` | Your skills |
| `src/components/EducationSection.jsx` | Your education + certifications |
| `src/components/ContactSection.jsx` | Your email |
| `src/components/Footer.jsx` | Social links |
| `public/Arpit_Resume.pdf` | Add your resume PDF |

### 5. Run
```bash
npm run dev
# Open http://localhost:5173
```

### 6. Admin Panel
Visit `/admin/login` — use the Firebase Auth email/password you created.

---

## Deployment
```bash
npm run build
# Deploy /dist folder to Vercel, Netlify, or Firebase Hosting
```

---

## Firestore Collections

```
projects/{id}
  title, description, techStack[], liveUrl, githubUrl,
  imageUrl, highlighted, createdAt, updatedAt

contacts/{id}
  name, email, subject, message, read, createdAt

settings/portfolio
  heroPhoto  (Cloudinary URL)
```

---

Developed with ❤️ by Arpit Singh Yadav
