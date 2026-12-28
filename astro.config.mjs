import { defineConfig } from 'astro/config';
const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner, repo] = repository.split('/');
const onActions = process.env.GITHUB_ACTIONS === 'true';
const isUserPage = owner && repo === `${owner}.github.io`;
export default defineConfig({site: onActions && owner ? `https://${owner}.github.io` : 'http://localhost:4321', base: onActions && repo && !isUserPage ? `/${repo}` : '/', trailingSlash: 'always'});
