import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { recipes } from '../src/data/recipes.js';

const publisherId = (process.env.ADSENSE_PUBLISHER_ID || 'pub-3622755701878546').trim();
if (publisherId && !/^pub-\d{16}$/.test(publisherId)) {
  throw new Error('ADSENSE_PUBLISHER_ID must be pub- followed by 16 digits');
}
let template = await readFile('dist/index.html', 'utf8');
if (publisherId) {
  template = template.replace('</head>', '<meta name="google-adsense-account" content="ca-' + publisherId + '" /></head>');
  await writeFile('dist/index.html', template);
  await writeFile('dist/ads.txt', 'google.com, ' + publisherId + ', DIRECT, f08c47fec0942fa0\n');
}
const siteUrl = (process.env.SITE_URL || 'https://recipe-project-pearl.vercel.app').replace(/\/$/, '');
if (siteUrl && !/^https?:\/\/[^/]+/.test(siteUrl)) throw new Error('SITE_URL must be a full website URL');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const duration = minutes => 'PT' + minutes + 'M';
for (const recipe of recipes) {
  const path = '/recipe/' + recipe.id;
  const url = siteUrl ? siteUrl + path : undefined;
  const description = recipe.name + ' recipe with ingredients, step-by-step instructions and cooking times. Serves ' + recipe.servings + '.';
  const data = {
    '@context': 'https://schema.org', '@type': 'Recipe', name: recipe.name,
    description, image: recipe.image, recipeCuisine: recipe.cuisine,
    prepTime: duration(recipe.prepTimeMinutes), cookTime: duration(recipe.cookTimeMinutes),
    totalTime: duration(recipe.prepTimeMinutes + recipe.cookTimeMinutes),
    recipeYield: String(recipe.servings) + ' servings',
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.instructions.map(text => ({ '@type': 'HowToStep', text })),
    ...(url ? { url } : {})
  };
  const content = `<main><h1>${escape(recipe.name)}</h1><p>${escape(description)}</p><img src="${escape(recipe.image)}" alt="${escape(recipe.name)}"><h2>Ingredients</h2><ul>${recipe.ingredients.map(x => '<li>' + escape(x) + '</li>').join('')}</ul><h2>Instructions</h2><ol>${recipe.instructions.map(x => '<li>' + escape(x) + '</li>').join('')}</ol><a href="/">All recipes</a></main>`;
  const html = template
    .replace(/<title>.*?<\/title>/, '<title>' + escape(recipe.name) + ' | RecipeFinder</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + escape(description) + '" />')
    .replace('</head>', (url ? '<link rel="canonical" href="' + escape(url) + '" />' : '') +
      '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script></head>')
    .replace('<div id="root"></div>', '<div id="root">' + content + '</div>');
  await mkdir('dist' + path, { recursive: true });
  await writeFile('dist' + path + '/index.html', html);
}
if (siteUrl) {
  const urls = ['', ...recipes.map(r => '/recipe/' + r.id), '/about', '/contact', '/privacy'];
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map(path => '<url><loc>' + escape(siteUrl + (path || '/')) + '</loc></url>').join('') + '</urlset>');
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl + '/sitemap.xml\n');
}

