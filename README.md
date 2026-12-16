# Cybertech Study Group
Responsive educational IT website for GitHub Pages.

## Upload
1. Extract this ZIP.
2. Upload the contents of this folder to the root of your `my-portfolio` repository.
3. Keep your existing `CNAME` file containing `mohitkushwaha.online`.
4. Commit to `main`. GitHub Pages should publish from `main / (root)`.
5. Enable Enforce HTTPS in Settings → Pages when available.

## Important before public launch
- Admin workspace is a local demo, NOT secure authentication. The password supplied in chat is intentionally not embedded in public JavaScript. Anyone can inspect client-side code. Use Supabase/Firebase Auth and server-side database rules for secure admin access.
- Blog posts and ratings use localStorage in this demo, so they are only visible in the current browser. Connect a database/CMS for shared public content and ratings.
- Language selector currently translates navigation labels only; full content translation needs additional translations.
- Replace the LinkedIn URL and `YOUR_EMAIL@example.com` in `index.html`.
- Review all portfolio details for accuracy before publishing.
- BIOS/firmware updates must follow the server manufacturer's instructions, compatibility checks, backups and approved maintenance windows.
