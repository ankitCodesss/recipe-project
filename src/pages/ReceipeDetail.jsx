import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { recipes } from '../data/recipes';

const API = 'https://dummyjson.com/recipes/';

export default function RecipeDetail() {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, status: 'loading' });
  const [checked, setChecked] = useState({});

  useEffect(() => {
    if (id.startsWith('local-')) return undefined;
    const controller = new AbortController();
    fetch(`${API}${encodeURIComponent(id)}`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(response.status === 404 ? 'We couldn’t find that recipe.' : 'The recipe could not be loaded.');
        return response.json();
      })
      .then(data => setResult({ id, status: 'success', data }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ id, status: 'error', message: error.message || 'A network issue interrupted the recipe.' });
      });
    return () => controller.abort();
  }, [id]);

  const local = recipes.find(recipe => recipe.id === id);
  const current = local ? { status: 'success', data: local }
    : id.startsWith('local-') ? { status: 'error', message: 'We couldn’t find that recipe.' }
    : result.id === id ? result : { status: 'loading' };
  if (current.status === 'loading') return <main className="detail-shell status-panel" role="status"><span className="loader"/> Setting the table…</main>;
  if (current.status === 'error') return <main className="detail-shell not-found-detail"><p className="eyebrow">A SMALL DETOUR</p><h1>{current.message}</h1><Link to="/" className="text-button">← Back to the collection</Link></main>;

  const recipe = current.data;
  const checkedForRecipe = checked[id] || {};
  const setIngredientChecked = (index, value) => setChecked(previous => ({ ...previous, [id]: { ...previous[id], [index]: value } }));
  const meta = [['PREP', recipe.prepTimeMinutes != null && `${recipe.prepTimeMinutes} min`], ['COOK', recipe.cookTimeMinutes != null && `${recipe.cookTimeMinutes} min`], ['SERVES', recipe.servings], ['CALORIES', recipe.caloriesPerServing != null && `${recipe.caloriesPerServing} kcal`]].filter(([, value]) => value !== false && value != null);

  return <main className="detail-shell">
    <Link to="/" className="back-link">← <span>Back to the collection</span></Link>
    <section className="detail-hero">
      <div className="detail-photo"><img src={recipe.image} alt={recipe.name} onError={event => { event.currentTarget.style.visibility = 'hidden'; }}/></div>
      <div className="detail-intro"><p className="eyebrow">{[recipe.cuisine, recipe.difficulty].filter(Boolean).join(' · ') || 'FROM THE COLLECTION'}</p><h1>{recipe.name}</h1>
        {recipe.rating != null && <p className="rating">★ {recipe.rating.toFixed(1)}{recipe.reviewCount != null && <span> · {recipe.reviewCount} reviews</span>}</p>}
        {recipe.tags?.length > 0 && <div className="tag-list">{recipe.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
      </div>
    </section>
    {meta.length > 0 && <section className="meta-strip" aria-label="Recipe details">{meta.map(([label, value]) => <div className="meta-item" key={label}><span>{label}</span><b>{value}</b></div>)}</section>}
    {recipe.mealType?.length > 0 && <p className="meal-type">A lovely fit for <b>{recipe.mealType.join(', ')}</b></p>}
    <section className="recipe-method">
      <div className="ingredients"><div className="section-number">01 / PREPARE</div><h2>What you’ll need</h2><p className="muted-intro">Ingredients from this recipe.</p><ul>
        {recipe.ingredients?.map((item, index) => <li key={`${item}-${index}`}><label className={checkedForRecipe[index] ? 'ingredient-done' : ''}><input type="checkbox" checked={!!checkedForRecipe[index]} onChange={event => setIngredientChecked(index, event.target.checked)}/><span className="checkmark" aria-hidden="true"/>{item}</label></li>)}
      </ul></div>
      <div className="instructions"><div className="section-number">02 / MAKE IT</div><h2>Let’s get cooking</h2><div className="instruction-list">
        {recipe.instructions?.map((step, index) => <article key={`${step}-${index}`}><span className="step-number">{String(index + 1).padStart(2, '0')}</span><p>{step}</p></article>)}
      </div></div>
    </section>
  </main>;
}
