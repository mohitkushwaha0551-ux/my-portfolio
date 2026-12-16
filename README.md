# Cybertech Study Group website

A responsive static learning website for Linux/RHCSA, Python, networking, server hardware, cybersecurity and IT tools.

## Run locally
Open `index.html` in a browser. No build step or package installation is required.

## Publish with GitHub Pages
1. Upload the contents of this folder to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Wait for the Pages deployment to finish.

## Personalise before publishing
- Update the LinkedIn link in `index.html` to your actual profile URL.
- Replace the Gmail placeholder `YOUR_EMAIL@example.com` with the email address you want to publish.
- Confirm the portfolio experience and education details are current.
- Replace the profile image at `assets/mohit-profile.webp` if needed.

## Important limitations
- Visitor ratings and admin-added posts use browser `localStorage`. They are not shared between visitors or devices.
- The Admin workspace is a local demo, not a secure authentication system. Do not add a password to public JavaScript.
- Shared ratings, secure admin access and public blog publishing require a backend/CMS with authentication, validation and spam protection.
- Linux commands are learning references. Some commands require root privileges, packages or configuration. Check `man` pages and practise in a disposable VM or approved lab. Verify disk names before storage operations.
