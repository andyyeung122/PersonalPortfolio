// GitHub Pages serves 404.html for unknown paths. Copying the app shell there
// lets deep links like /PersonalPortfolio/work/ssr-to-spa boot the Angular router.
import { copyFileSync, writeFileSync } from 'node:fs';

copyFileSync('docs/index.html', 'docs/404.html');
writeFileSync('docs/.nojekyll', '');
console.log('docs/404.html and docs/.nojekyll written');
