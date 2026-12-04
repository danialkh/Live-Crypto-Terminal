# NEXUS_ — Live Crypto Terminal

A lightweight, responsive bento-grid crypto terminal styled with a dark monospace interface and real-time price flash animations.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── README.md
Features
Responsive Bento Grid: Adapts from a multi-column desktop layout to a 2-column mobile grid and single-column ultra-narrow view.

Price Flash States: Supports .flash-green and .flash-red classes for live price tick feedback.

Zero-Build Static Frontend: Plain HTML, CSS, and JavaScript—no bundler required.

Running Locally
Serve the project folder with any local static web server:

Bash
# Using Python
python3 -m http.server 8080

# Or using Node (npx)
npx serve .
Open http://localhost:8080 in your browser.

Deployment
Pushes to main automatically trigger .github/workflows/deploy.yml via GitHub Actions to validate files and deploy to GitHub Pages.

To enable deployment:

Go to Settings → Pages in your GitHub repository.

Under Build and deployment → Source, select GitHub Actions