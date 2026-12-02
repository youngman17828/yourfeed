# Your Feed

A browser-based thumbnail tester for YouTube desktop, YouTube mobile, Shorts, and Roblox homepage tiles and small icons.

Open `index.html` in a browser to run it locally. Image previews use local files and clear when the page reloads. The app has no build step or runtime dependencies.

## GitHub Pages

Put the contents of this folder in the root of a new public repository. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Pushes to that branch publish updates. The relative asset paths work on both a project URL and an account or organization URL.

## Sample thumbnails and creator showcase

Each page load selects five neighboring samples for each YouTube feed from the library in `assets/samples/`. To add a sample, add its image and set the matching sample’s `image` property in `app.js` to its relative path. Roblox cards currently use CSS placeholders and fictional titles. The creator showcase is in `index.html`, where approved creator names or logos can be added. An optional support button can link to the project’s donation page once there is a URL.
