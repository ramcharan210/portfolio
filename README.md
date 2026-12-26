# Ram Charan Nijampudi Portfolio

My personal portfolio, showcasing my projects, skills, achievements and academics.

**Live demo:** https://portfolio-ram-0b9e.vercel.app/

## Features

- Responsive layout with a mobile menu
- Scroll reveal animations that respect reduced-motion settings
- Sizing based on relative units
- Content kept in one data file for easy updates
- Links to my resume, coding profiles and project repositories

## Tech stack

React · JavaScript · Tailwind CSS · HTML · CSS · Vite · React Icons · Vercel

## Run locally

You need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/ramcharan210/portfolio.git
cd portfolio
npm install
npm run dev
```

To test the production build:

```bash
npm run build
npm run preview
```

## Project structure

```
portfolio/
├── public/          # Favicon
├── src/
│   ├── App.jsx      # Page layout and sections
│   ├── data.js      # Projects, skills, achievements and contacts
│   ├── index.css    # Theme colours, fonts and animations
│   └── main.jsx     # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## Updating content

Edit `src/data.js`, then push your changes. Vercel redeploys automatically.

## Contact

- GitHub: [ramcharan210](https://github.com/ramcharan210)
- LinkedIn: [ramcharannijampudi](https://www.linkedin.com/in/ramcharannijampudi)
