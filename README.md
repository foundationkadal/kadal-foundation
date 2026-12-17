# Kadal Foundation

A static, GitHub Pages-ready recreation of [kadalfoundation.org](https://kadalfoundation.org/). The site has no build step or runtime dependencies.

## Run locally

Open `index.html` in a browser, or serve this folder with a local web server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create an empty GitHub repository named `kadal-foundation` (do not initialize it with a README).
2. With Git installed, open PowerShell in this folder and publish the project:

   ```powershell
   git init -b main
   git add .
   git commit -m "Add static Kadal Foundation website"
   git remote add origin https://github.com/<your-github-username>/kadal-foundation.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
4. The included workflow deploys the site after each push to `main`.
5. The `CNAME` file keeps `kadalfoundation.org` as the intended custom domain. In the domain's DNS settings, point the apex domain to GitHub Pages using GitHub's current published A/AAAA records and set `www` to a CNAME for `<your-github-username>.github.io`. Add the custom domain in **Settings → Pages** and wait for DNS/HTTPS verification before changing or cancelling the old hosting.

## Notes

- The contact form opens the visitor's email application; a static site cannot deliver form submissions without a separate form service.
- Cookie consent stores only the visitor's preference in their browser. This replica does not include GoDaddy analytics.
- Confirm that any GoDaddy-provided stock photography in the original site is licensed for use outside GoDaddy before cancelling the existing hosting plan.
