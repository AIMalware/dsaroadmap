# DSA Track — 45 Day Challenge

A React + Vite DSA practice tracker with 45 days and 135 LeetCode links.

## Features
- 45-day roadmap, 3 problems per day
- Click a problem title to open its LeetCode page
- Checkbox for every question
- Progress percentage, completed days and questions
- Search by question or topic
- Filter all / to-do / solved
- Mark or unmark a whole day
- Progress automatically saved in browser `localStorage`

## Run locally
Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Extract this project ZIP.
2. Push the project folder to a GitHub repository.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Framework preset: **Vite**
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy**.

No environment variables or backend are required. Progress is stored in each user's browser, so it remains on that browser/device and is not synced between devices.
