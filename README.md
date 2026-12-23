# Mohamed Noorul Haq M. — Portfolio

A responsive, accessible portfolio for AI, machine learning and data science internships. Built with React, Vite, Tailwind CSS and Lucide React. The site is entirely static.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build and local preview, run

```sh
npm run build
npm run preview
```

## Update content

Edit `src/data/portfolio.js` to update personal information, education, links, projects, skills, achievements and certifications. Add an object to `projects` or `certifications` using the existing entries as examples. Leave optional URLs empty to hide their links. The first project appears as the featured project.

Replace `public/resume.pdf` with your updated PDF. If the file is absent at build time, the download button is hidden. Restart the development server after adding or removing the file. Update the page metadata in `index.html` when changing the site identity.

## Deploy with Vercel

Import the GitHub repository into Vercel and select the Vite preset. Set the build command to `npm run build` and the output directory to `dist`. No environment variables or backend are required. Use the Hobby plan where eligible.

With the GitHub integration connected, commits pushed to the production branch automatically trigger a production deployment. Other branches can generate preview deployments.

```sh
git add .
git commit -m "Update portfolio"
git push origin main
```

Check the deployment in the Vercel dashboard after pushing.
