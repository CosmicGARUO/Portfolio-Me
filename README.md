# Kim Andrie Ogdol: Portfolio

React, Vite, Tailwind CSS, and Framer Motion. Static site with no backend.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # check the production build
```

## Editing content

All text is in `src/data/`. Components do not need to change.

| To change | Edit |
| --- | --- |
| Name, about, email, education, certification | `src/data/profile.js` |
| GitHub link | `GITHUB_URL` at the top of `src/data/profile.js` |
| Projects, their links and screenshots | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Chat answers | `src/data/chat.js` |

**Resume:** save the file as `public/resume.pdf`.

**Screenshots:** save the image in `public/projects/` (WebP, about 1280px wide, 2:1 shape works best),
then set `image: '/projects/your-file.webp'` on the project. `null` shows a placeholder.

**Project links:** set `githubUrl` or `liveUrl` on a project. The button appears when the value is not `null`.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New > Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (build `npm run build`, output `dist`) and choose **Deploy**.
