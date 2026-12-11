# Shafiga Sadigova — Personal Portfolio

A dark-blue, Uzun Nard-inspired personal portfolio for SITE 1101 at ADA University, built with plain HTML, CSS, and JavaScript. The site introduces Shafiga Sadigova, an Electrical & Electronics Engineering undergraduate, and presents her hands-on work in electronics, programming, robotics, and community education.

Live website: [https://sefiqesadigova.github.io/Project-4-/](https://sefiqesadigova.github.io/Project-4-/)

## Sections
- `index.html` (`#home`) — Home: editorial introduction, portrait photo, academic focus, and CV download
- `index.html` (`#about`) — About: background, education, achievements, and the playable Uzun Nard game
- `index.html` (`#projects`) — Projects: Transistor-Based Logic Gates, Hour of Code, and the Autonomous Line-Following LEGO Robot, each with a photo, description, and video link

## Project structure
    .
    ├── index.html                      # Home, About, interactive Uzun Nard game, and Projects
    ├── styles.css                      # Dark-blue theme, layout, animations, and responsive styles
    ├── script.js                       # Navigation, custom cursor, and Uzun Nard game logic
    ├── Shafiga-Sadigova-Resume.pdf     # CV
    ├── shafigasadigova.PNG             # About section photo
    ├── shafigasadigova2.PNG            # Hero portrait photo
    ├── project1.PNG                    # Transistor-Based Logic Gates photo
    ├── project2.PNG                    # Hour of Code photo
    └── project3.png                    # Autonomous LEGO Robotics photo

## Features
- Dark-blue editorial design with crisp blue accents and a custom circular Nard cursor
- Responsive layout optimized for single-viewport desktop and mobile screens
- Gamified About section: play Uzun Nard as black checkers against the computer (white checkers) with 3D rolling dice, legal-move indicators, head-rule enforcement, and complete bearing-off rules
- Locked skills on the About section unlock progressively as you play and complete turns
- Project cards with photos, descriptions, and YouTube video links
- Downloadable CV (PDF)
- Shared navigation bar and footer with a link to this repository

## Run locally
No build step or dependencies are needed. Open `index.html` in a modern browser, or serve the folder with any static-file server. For example, with Python installed:

    python -m http.server 8000

Then visit `http://localhost:8000`. The typefaces are loaded from Google Fonts; system sans-serif fallbacks are used if the fonts are unavailable.

## Built with
HTML, CSS, and JavaScript. The site was developed with the help of GitHub Copilot in VS Code.
