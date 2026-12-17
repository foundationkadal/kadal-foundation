# Kadal Foundation

A static, GitHub Pages-ready recreation of [kadalfoundation.org](https://kadalfoundation.org/). The site has no build step or runtime dependencies.

## Run locally

Open `index.html` in a browser, or serve this folder with a local web server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

The repository is [foundationkadal/kadal-foundation](https://github.com/foundationkadal/kadal-foundation). The included Actions workflow enables GitHub Pages and deploys the static site after each push to `main`.

The `CNAME` file keeps `kadalfoundation.org` as the intended custom domain. In the domain's DNS settings, point the apex domain to GitHub Pages using GitHub's current published A/AAAA records and set `www` to a CNAME for `foundationkadal.github.io`. Wait for deployment and DNS/HTTPS verification before changing or cancelling the old hosting.

## Notes

- The contact form opens the visitor's email application; a static site cannot deliver form submissions without a separate form service.
- Cookie consent stores only the visitor's preference in their browser. This replica does not include GoDaddy analytics.
- Confirm that any GoDaddy-provided stock photography in the original site is licensed for use outside GoDaddy before cancelling the existing hosting plan.
