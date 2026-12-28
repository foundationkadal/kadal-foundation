# Kadal Foundation

A static, GitHub Pages-ready recreation of [kadalfoundation.org](https://kadalfoundation.org/). The site has no build step or runtime dependencies.

## Run locally

Open `index.html` in a browser, or serve this folder with a local web server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Update volunteer activities

The Volunteer Activities page is at `volunteer-activities/index.html` and is linked from the site navigation. Add new activity cards in that page, ordered newest first. Store event photos and videos in `assets/images/activities/` and reference them with paths such as `../assets/images/activities/photo.jpg` from the activities page. Add only event details and media approved for public sharing.

## Publish with GitHub Pages

The repository is [foundationkadal/kadal-foundation](https://github.com/foundationkadal/kadal-foundation). The included Actions workflow enables GitHub Pages and deploys the static site after each push to `main`. The site is published at [https://foundationkadal.github.io/kadal-foundation/](https://foundationkadal.github.io/kadal-foundation/).

No custom domain is configured for GitHub Pages, so `kadalfoundation.org` remains separate and continues to follow its current DNS settings. If you want to connect it later, configure the custom domain in the repository's Pages settings and update its DNS records.

## Notes

- The contact form opens the visitor's email application; a static site cannot deliver form submissions without a separate form service.
- Cookie consent stores only the visitor's preference in their browser. This replica does not include GoDaddy analytics.
- Confirm that any GoDaddy-provided stock photography in the original site is licensed for use outside GoDaddy before cancelling the existing hosting plan.
