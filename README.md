# Shafiga Sadigova | Personal Portfolio

A personal portfolio website created for the SITE 1101 course at ADA University. Inspired by the traditional Azerbaijani game of Uzun Nard, the website combines a dark-blue visual identity with interactive elements to present Shafiga Sadigova's academic background, technical interests, projects, and community involvement.

**Live Preview:** [Visit the Portfolio](https://sefiqesadigova.github.io/Project-4-/)

## About the Website

The portfolio is organized into three main sections, each highlighting a different part of Shafiga's background and experience.

### 01. Home
The landing page provides an introduction to Shafiga, featuring:
- A personal portrait and introduction.
- Her academic background in Electrical & Electronics Engineering.
- Areas of interest and technical focus.
- A downloadable CV.

### 02. About
This section gives a closer look at her education, achievements, and personal background. It also includes an interactive Uzun Nard game, allowing visitors to play as black against a computer-controlled white opponent.

### 03. Projects
A collection of practical and educational projects, including:
- **Transistor-Based Logic Gates** — Building basic logic gates using transistors.
- **Hour of Code** — Participating in an educational coding activity.
- **Autonomous Line-Following LEGO Robot** — Building and programming a LEGO robot capable of following a line independently.

Each project includes a photograph, a short explanation, and a link to its corresponding video.

## Interactive Elements & Features

Beyond its portfolio content, the website includes several interactive details:

- **Visual Design:** A dark-blue theme with bright blue accents, subtle animations, and a custom circular cursor inspired by Nard.
- **Responsive Layout:** Designed to adapt to desktop and mobile screen sizes.
- **Uzun Nard Game:** A playable game featuring 3D dice animations, legal-move indicators, head-rule enforcement, and complete bearing-off rules.
- **Progressive Skill Unlocking:** Skills displayed in the About section become available as the player completes turns and progresses through the game.
- **Project Showcase:** Individual project cards with images, descriptions, and YouTube video links.
- **CV Access:** Visitors can download Shafiga's resume directly from the website.
- **Navigation:** A shared navigation bar and footer, including a link to the GitHub repository.

## Technologies & Tools

The website was developed using standard web technologies, without additional frameworks or build tools.

| Technology | Purpose |
|---|---|
| HTML | Page structure and content |
| CSS | Styling, animations, layouts, and responsiveness |
| JavaScript | Navigation, cursor interactions, and game functionality |
| VS Code | Development environment |
| GitHub Copilot | AI-assisted development |

Google Fonts provides the website's typography, with system sans-serif fonts as fallbacks.

## Project Structure

```text
Project-4-/
│
├── index.html
│   └── Home, About, Uzun Nard game, and Projects
│
├── styles.css
│   └── Visual styling, animations, and responsive layout
│
├── script.js
│   └── Navigation, custom cursor, and game mechanics
│
├── Shafiga-Sadigova-Resume.pdf
│
├── shafigasadigova.PNG
├── shafigasadigova2.PNG
│
├── project1.PNG
├── project2.PNG
└── project3.png
```

## Running the Project Locally

No installation, dependencies, or compilation are required.

1. Download or clone the repository.
2. Open the project folder.
3. Launch `index.html` in a modern web browser.

Alternatively, run a local server using Python:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

The website can run directly in a browser, provided the required project files are kept in their original locations.
