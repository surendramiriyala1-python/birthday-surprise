# Birthday Surprise for My Angry Bird

A fully responsive, romantic birthday experience built with HTML, CSS, and vanilla JavaScript.

## Run locally

From the project parent folder:

```bash
cd birthday-surprise
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Add personal photographs

Place your photographs in `assets/images/`, then replace each `.photo-placeholder` element in `index.html` with:

```html
<img src="assets/images/your-photo.jpg" alt="A special memory">
```

Keep the figure and `figcaption` structure unchanged. Supported formats include JPG, PNG, and WebP.

## Add background music

Add an MP3 file at:

```text
assets/music/birthday-music.mp3
```

The visible music button in the lower-right corner starts and pauses playback. Browsers do not allow media to autoplay, so playback always begins only after she taps the button.

## GitHub Pages

1. Push the `birthday-surprise` folder to a GitHub repository.
2. Open **Settings > Pages**.
3. Under **Source**, choose the repository branch and the folder containing `index.html`.
4. If `birthday-surprise` is the repository root, deploy from `/ (root)`. If it is a subfolder, deploy that subfolder or copy `index.html`, `style.css`, `script.js`, and `assets` to the repository root.
