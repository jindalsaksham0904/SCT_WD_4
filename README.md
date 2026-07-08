# The Artisan Journal (Living Desk Planner)

**A highly interactive, tactile day-planner built for the modern web.**

## Description

The Artisan Journal is not your average to-do list. It's a premium, physical day-planner notebook sitting on a "Living Desk" environment. Built entirely with vanilla web technologies, it features an immersive, skeuomorphic interactive experience complete with physical textures, interactive desk clutter, and procedurally generated mechanical audio feedback—all without a single external image or audio file.

This project was built as part of the SkillCraft Technology Web Dev Internship — Task 04 (To-Do Web App).

## Features

- **The Living Desk**: A dark, textured workspace featuring interactive, draggable, and clickable SVG desk props.
- **Draggable Paperclips**: Drag and drop metallic paperclips around the desk, complete with a satisfying synthesized "clink" sound on release.
- **Brass Fidget Pen**: Click the fountain pen to physically depress it, play a mechanical "click", and cycle the journal's ink color (Plum, Navy Blue, Forest Green).
- **Desk Lamp Pull-Chain**: Pull the brass chain to play a heavy "ka-chunk" and toggle the lighting environment between a dramatic midnight spotlight and a soft daylight wash.
- **Tactile Journal**: Dark stitched leather binding and a warm cream paper background given authentic tooth via an inline SVG noise filter.
- **Gold Foil Headers**: Date groups feature a stunning metallic gradient that tracks your mouse position to simulate real physical foil catching the light.
- **Mechanical Haptics**: Native Web Audio API synthesis produces a raspy pencil scratch when checking off tasks, and a soft paper rustle when adding or re-sorting items.
- **Smart Task Management**: Tasks are persistently stored in `localStorage` and dynamically grouped by Overdue, Today, Tomorrow, Future Dates, and No Date.
- **Accessible & Responsive**: Fully usable on mobile (the journal expands to 100% width, hiding the desk props) and fully respects `prefers-reduced-motion` by gracefully falling back to instant state changes and muting audio.

## Tech Stack

Built strictly with:
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

*No frameworks, no build tools, no external image assets, no external audio files.*

## How to Run Locally

1. Clone this repository to your local machine.
2. Open the project folder.
3. Simply double-click `index.html` to open it in your web browser. 
4. Enjoy! There is absolutely no build step or local server required.
