# Mellcraft website

Ukrainian-language Minecraft survival server website built with Astro for GitHub Pages.

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
1. Create a GitHub repository and upload the contents of this folder.
2. Push the default branch as `main`.
3. Open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
4. The included workflow builds and deploys the site on every push to `main`.

Astro detects the repository name in GitHub Actions and configures the correct base path for project sites. For `OWNER.github.io` repositories it uses `/`.

## Customize
Edit `src/config.ts` to change the server IP and social links. Live status uses the public mcsrvstat.us API and refreshes once per minute.

There is intentionally **no shop, checkout, donation form, or payment integration** on this website. Any purchases or donations are handled in Discord. Interface sounds are synthesized locally and only play after the visitor enables them; nothing autoplays. The rules page contains starter wording and must be checked against the actual server rules before publishing. The hero currently uses a stylized placeholder scene; replace it with an authorized screenshot of your actual server world when available.
