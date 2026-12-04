# Charlie C. Reyes - Angular portfolio

Angular 22 standalone components with signals. No UI library.

## Run locally
    npm install
    npm start          # http://localhost:4200

## Build for GitHub Pages (or any static host)
    npm run build -- --base-href ./
    # upload everything inside dist/portfolio/browser

## Connect the contact form
Deploy the Worker in `contact-api`, then paste its address into `src/app/config.ts` (API_URL) and rebuild.
Until then the form opens the visitor's email app.

## Where things are
- `src/app/data.ts`   languages, skills and jobs (edit your content here)
- `src/app/*.ts`      one component per section
- `src/styles.css`    all styling, light and dark themes
