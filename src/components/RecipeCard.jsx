import { useRef } from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe, index = 0 }) {
  const ref = useRef(null);
  const move = (event) => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.transform = `perspective(1000px) rotateX(${(0.5-y)*2}deg) rotateY(${(x-0.5)*2}deg) translateY(-4px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  const time = [recipe.prepTimeMinutes, recipe.cookTimeMinutes].filter(Number.isFinite).reduce((a,b)=>a+b,0);
  return <Link ref={ref} to={`/recipe/${recipe.id}`} className="recipe-card" onPointerMove={move} onPointerLeave={reset} style={{'--delay': `${Math.min(index, 8)*70}ms`}}>
    <div className="card-image-wrap"><img src={recipe.image} alt={recipe.name} loading="lazy" onError={(e)=>{e.currentTarget.style.visibility='hidden';}} /><span className="card-index">{String(index+1).padStart(2,'0')}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
    <div className="card-copy"><div className="card-meta"><span>{recipe.cuisine || recipe.mealType?.[0] || 'RECIPE'}</span>{recipe.difficulty && <span>{recipe.difficulty}</span>}</div><h3>{recipe.name}</h3><div className="card-bottom">{Number.isFinite(recipe.rating) && <span>★ {recipe.rating.toFixed(1)}</span>}{time > 0 && <span>{time} min</span>}</div></div>
  </Link>;
}
