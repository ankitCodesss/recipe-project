import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { recipes } from '../data/recipes';

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const recipe = recipes.find(r => pathname === '/recipe/' + r.id);
    const label = ({ '/about': 'About', '/contact': 'Contact', '/privacy': 'Privacy' })[pathname];
    const description = recipe
      ? recipe.name + ' recipe with ingredients, step-by-step instructions and cooking times. Serves ' + recipe.servings + '.'
      : 'Discover approachable recipes for everyday cooking with RecipeFinder.';
    document.title = recipe ? recipe.name + ' | RecipeFinder' : label ? label + ' | RecipeFinder' : 'RecipeFinder — The Art of Taste';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
    document.querySelectorAll('script[type="application/ld+json"]').forEach(node => node.remove());
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(pathname, canonical.href).href;
    if (recipe) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Recipe', name: recipe.name,
        description, image: recipe.image, recipeCuisine: recipe.cuisine,
        prepTime: 'PT' + recipe.prepTimeMinutes + 'M', cookTime: 'PT' + recipe.cookTimeMinutes + 'M',
        totalTime: 'PT' + (recipe.prepTimeMinutes + recipe.cookTimeMinutes) + 'M',
        recipeYield: recipe.servings + ' servings', recipeIngredient: recipe.ingredients,
        recipeInstructions: recipe.instructions.map(text => ({ '@type': 'HowToStep', text }))
      });
      document.head.appendChild(script);
    }
  }, [pathname]);
  return null;
}
