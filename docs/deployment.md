# GitHub Pages deployment

Set Settings > Pages > Build and deployment > Source to GitHub Actions. The Deploy Pages workflow validates and builds the project before uploading dist and deploying it. CI also runs on pull requests. No secrets or backend are required.

Expected URL: https://igor3rodrigues.github.io/devtools/

The relative Vite base and hash routing are retained. Check the manifest, service worker scope, asset requests and offline reload at the deployed URL. First access requires connectivity.

To redeploy, run `gh workflow run pages.yml --ref main`. Check workflow results before creating a release.
