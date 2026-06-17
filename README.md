# Globale Energie - Climatisation

React + Tailwind cinematic AC website.

## Updates in this version

- Background video now loads from the Cloudinary URL:
  https://res.cloudinary.com/dfamlzfp7/video/upload/v1781641632/background_ldke9i.mp4
- Removed the old local background video to keep the project lightweight.
- Added the scroll-down expertise section from the provided reference image.
- Kept the hero style and glass design.
- Added Cloudinary preconnect for faster video loading.
- Added lazy-loaded optimized expertise images.
- Build tested successfully.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy the `dist` folder, or upload this project to Netlify/Vercel with:

- Build command: `npm run build`
- Publish directory: `dist`
