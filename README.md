# Open Science Classroom

Open Science Classroom is a free collection of 43 interactive science laboratories for learners and educators. The project is hosted by the Open-Science-Learning organisation.

Website: <https://open-science-learning.github.io/>

## Development and tests

The site is a static website with no build step. To run the regression checks locally, serve this directory over HTTP and run `node tests/browser-checks.mjs` and `node tests/science-browser.mjs`. The checks use Playwright and Chromium. GitHub Actions runs both test scripts on pushes and pull requests to `main`.

## Licensing

Software source and simulation engines are licensed under AGPL-3.0-only. Original educational content, including explanations and investigation prompts, is licensed under CC BY-NC-SA 4.0. The project name, logo and branding are excluded from these licence grants. See [LICENSING.md](LICENSING.md) for details and third-party notices.
