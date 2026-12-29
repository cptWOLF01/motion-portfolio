# Motion Portfolio

Himanshu Mahire’s interactive portfolio for software development, games and AI projects.

The opening sequence types my name on a 3D mechanical keyboard. Drag the keyboard to rotate it, then scroll to take a switch apart and explore selected projects. Each case study includes system diagrams and an illustrative animation.

## Run locally

Use Node.js 22.12+ or Node.js 24 with npm.

~~~sh
git clone https://github.com/cptWOLF01/motion-portfolio.git
cd motion-portfolio
npm ci
npm run dev
~~~

Open the local URL printed by Vite. Use /index.html#home to skip the typing sequence during development.

## Build and preview

~~~sh
npm run build
npm run preview
~~~

Publish the full `dist/` directory to a static host. The build generates Home, About, Work, Project, Resume and Contact pages. Keep the images, technology icons and PDF alongside the generated HTML.

## Project layout

| Path | Purpose |
| --- | --- |
| index.html | Shared page structure and navigation |
| src/main.js, src/motion.js | Startup, routing, typing and scroll behavior |
| src/keyboard.js, src/model.mjs, src/switch.js | Three.js models and interaction |
| src/balls.js | Matter.js simulation for the technology icons |
| src/story.js, src/featured.js, src/about.js | Home and About sections |
| src/work.js, src/case-studies.js, src/arcade-studies.json | Projects and case study content |
| src/architecture.js, src/diagrams.js | System architecture and data flow diagrams |
| src/styles/ | Layout, responsive styling and color themes |
| public/ | Project artwork, favicon, icons and résumé files |
| scripts/export.mjs | Optional keyboard model export |
| vite.config.mjs | Development routes and static page generation |

Run **npm run export:keyboard** to generate the keyboard GLB locally. The site renders its model from source.

See [credits.txt](credits.txt) for the keyboard design reference.
