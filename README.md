# Doodle Canvas

A minimal drawing app built with vanilla JavaScript. Draw with a mouse, a finger or a stylet, pick a color, clear the canvas and download your drawing as a PNG image. This is a learning project: it has no framework and no backend.

## Live demo

To be completed after deployment: <GitHub Pages link>

## Technologies

- HTML5 (Canvas element)
- CSS3 (custom properties, responsive layout)
- JavaScript (vanilla): Canvas API and Pointer Events
- Git and GitHub Pages

## Features

- Draw with a mouse, a finger or a stylet (one code path thanks to Pointer Events)
- Color picker for the stroke color
- Clear button: repaints the canvas in white
- Download button: exports the drawing as `doodle.png` with a white background
- Responsive canvas: it shrinks on small screens and the pointer position is converted so the stroke always follows the cursor
- Page scrolling is disabled on the canvas so touch drawing does not scroll the page

## Run locally

1. Download or clone the repository:
   ```
   git clone https://github.com/your-username/doodle-canvas.git
   ```
2. Open `index.html` in your browser, or use the Live Server extension in VS Code.

No installation or internet connection is required.

## Project structure

```
doodle-canvas/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Known limitations

- Drawing needs a pointer (mouse, finger or stylet): it cannot be done with the keyboard. The color picker and the two buttons can be used with the keyboard.
- The drawing area has a fixed resolution of 800 x 500 pixels.
- The stroke width is fixed, and there is no undo.
- The drawing is not saved: reloading the page clears it.

## Author

Marion Serange