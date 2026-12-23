# Ali Bakry — Portfolio

Personal portfolio website showcasing web & UI projects, certificates, and contact links.

## Features

- Responsive layout built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript
- Shared projects and certificates stored in `data.json` (with static HTML fallback if opened directly without a server)
- Touch- and button-friendly horizontal projects carousel with scroll snapping
- Admin panel (`admin.html`) for adding local draft items, deleting individual drafts, and exporting an updated `data.json` to publish changes for all visitors
- Optimized image assets organized inside `images/`

## Structure

```text
.
├── index.html          # Main portfolio page
├── admin.html          # Local draft admin panel + JSON exporter
├── data.json           # Published projects and certificates
├── css/
│   ├── index.css
│   └── admin.css
├── js/
│   ├── script.js
│   └── admin.js
└── images/             # Optimized images and icons
```

## Updating Content

1. Open `admin.html` in a browser (via Live Server or local HTTP server).
2. Add new projects or certificates — they appear immediately on `index.html` as local drafts.
3. Click **Export data.json**, replace `data.json` in the repo, and commit the change to GitHub so all visitors see the updates.
4. To add live project links or your LinkedIn / X / Email contact links, update `data.json` and the Contact section in `index.html`.
