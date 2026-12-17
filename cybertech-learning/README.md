# Cybertech Learning

A responsive, static IT learning website designed for GitHub Pages.

## Included
- Corporate-style responsive homepage and course pages
- Linux/RHCSA, Ansible, Networking, Server, Hardware, Security, Python, Labs and Documentation learning paths
- Searchable course cards
- Expandable curriculum modules
- Browser-local topic completion tracking (no login/database required)
- AI data-centre hero artwork
- Custom domain file: `CNAME`

## Before publishing
1. Open `assets/js/config.js`.
2. Replace `linkedinUrl` with your exact public LinkedIn profile URL. The current value is a generic LinkedIn homepage because your exact profile URL was not provided.
3. Confirm that you control `mohitkushwaha.online` and that its DNS can be edited.

## GitHub Pages deployment
1. Create a GitHub repository named `cybertech-learning`.
2. Upload all files and folders from this ZIP to the repository root (not the ZIP file itself).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. In the Custom domain field, enter `mohitkushwaha.online` and Save.
7. At your domain DNS provider, add:
   - A records for `@` pointing to GitHub Pages IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME record for `www` pointing to `<your-github-username>.github.io`
8. Wait for DNS propagation, then enable **Enforce HTTPS** in GitHub Pages settings.

Do not delete existing DNS records until you understand what services they support. DNS changes can take time to propagate.

## Important limitations
GitHub Pages hosts static HTML, CSS and JavaScript. It does not run a server-side database, user authentication, admin CMS or server-side progress tracking. Topic progress is saved only in the learner's current browser using localStorage. Add a backend service later if you need accounts, shared progress, comments or an admin dashboard.

## Learning content note
The curriculum is a structured study roadmap. For vendor-specific certification preparation, always compare topics with the current official exam objectives and documentation. Cybertech Learning is an independent learning project and is not vendor-endorsed.
