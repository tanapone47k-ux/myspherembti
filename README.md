# MySphere — WebGL Prototype 01

A small, browser-based 3D room prototype for the MySphere project.

## Run locally
Because this project uses JavaScript modules, run it through a local web server (not by opening `index.html` directly).

For example, with Python:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## Publish on GitHub Pages
1. Create a new GitHub repository, e.g. `mysphere-webgl`.
2. Upload `index.html`, `main.js`, and `style.css` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Open the published Pages URL after deployment finishes.

## Controls
- Click inside the scene to capture the mouse.
- `W A S D` or arrow keys to walk.
- Move the mouse to look around.
- Look at an object and press `E` to inspect it.
- Press `Esc` to release the mouse.

## Prototype scope
- One small apartment room.
- Rain outside the window.
- Warm desk lamp and soft ambient lighting.
- A sleeping cat.
- Simple first-person movement and inspectable objects.

This is a first playable blockout. The next pass should focus on proportions, art direction, better lighting/materials, sound, and a small street view beyond the apartment.
