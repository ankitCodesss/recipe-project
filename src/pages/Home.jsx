import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import RecipeCard from '../components/RecipeCard';
import { recipes as collection } from '../data/recipes';



export default function Home() {
  const [recipes, setRecipes] = useState([]); const [query, setQuery] = useState(''); const [draft, setDraft] = useState('');
  const [total, setTotal] = useState(0); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const requestId = useRef(0); const gridRef = useRef(null);
  async function load(search = '', skip = 0) {
    const request = ++requestId.current;
    setLoading(true);
    setError('');
    const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
    const local = collection.filter(recipe => terms.every(term =>
      [recipe.name, recipe.cuisine, ...recipe.ingredients].join(' ').toLowerCase().includes(term)
    ));
    const localPage = local.slice(skip, skip + 9);
    const remoteSkip = Math.max(0, skip - local.length);
    const remoteLimit = 9 - localPage.length;
    try {
      const url = new URL(search ? 'https://dummyjson.com/recipes/search' : 'https://dummyjson.com/recipes');
      url.searchParams.set('skip', String(remoteSkip));
      url.searchParams.set('limit', String(remoteLimit || 1));
      if (search) url.searchParams.set('q', search);
      const response = await fetch(url);
      if (!response.ok) throw new Error('Recipe collection could not be loaded.');
      const data = await response.json();
      if (request !== requestId.current) return;
      const page = [...localPage, ...(remoteLimit ? data.recipes : [])];
      setRecipes(current => skip ? [...current, ...page] : page);
      setTotal(local.length + data.total);
    } catch {
      if (request !== requestId.current) return;
      if (!skip) {
        setRecipes(localPage);
        setTotal(local.length);
      }
      setError('The additional recipe collection could not be loaded. Please try again.');
    } finally {
      if (request === requestId.current) setLoading(false);
    }
  }
  useEffect(() => {
    const requestSequence = requestId;
    const timer = window.setTimeout(() => load(), 0);
    return () => { window.clearTimeout(timer); requestSequence.current++; };
  }, []);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-content > *', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .65, stagger: .08, ease: 'power2.out', clearProps: 'all' });
      gsap.fromTo('.hero-visual', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .8, delay: .12, ease: 'power2.out', clearProps: 'all' });
    });
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (!gridRef.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const cards = gridRef.current.children;
    const tween = gsap.fromTo(cards, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .42, stagger: .055, ease: 'power2.out', clearProps: 'all' });
    return () => tween.kill();
  }, [recipes]);
  function search(event) { event.preventDefault(); const clean = draft.trim(); setQuery(clean); load(clean); }
  return <main>
    <section className="hero" aria-labelledby="hero-title"><div className="hero-content"><div className="eyebrow"><span className="eyebrow-line"/> THE ART OF TASTE <span className="eyebrow-line"/></div><h1 id="hero-title">Good food.<br/><em>Beautifully</em> discovered.</h1><p>A considered collection of recipes for the curious cook and the everyday table.</p><a className="hero-cta" href="#collection">Explore the collection <span aria-hidden="true">↓</span></a><div className="hero-footnote">A little inspiration<br/>for what’s cooking.</div></div><div className="hero-visual"><div className="hero-photo"><img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1300&q=85" alt="Beautifully plated seasonal meal with fresh ingredients" fetchPriority="high" /></div><span className="photo-caption">A TABLE WORTH GATHERING AROUND</span><span className="hero-stamp">FRESH<br/><b>FINDS</b><br/>01 — 26</span></div><span className="hero-side-label">SEASONAL IDEAS · EVERYDAY MAGIC</span></section>
    <section className="collection section-shell" id="collection"><div className="section-heading"><div><div className="eyebrow section-kicker">THE COLLECTION <span className="eyebrow-line"/></div><h2>Find your next<br/><em>favorite.</em></h2></div><p>From weeknight comforts to the dishes worth slowing down for.</p></div>
      <form className="search-form" onSubmit={search} role="search"><label className="sr-only" htmlFor="recipe-search">Search recipes</label><span className="search-icon" aria-hidden="true">⌕</span><input id="recipe-search" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Search by dish, ingredient, cuisine…" /><button type="submit">Search <span aria-hidden="true">↗</span></button></form>
      <div className="results-line"><span>{query ? `RESULTS FOR “${query}”` : 'A FEW GOOD THINGS'}</span><span>{!loading && `${total} ${total===1?'RECIPE':'RECIPES'}`}</span></div>
      {loading && <div className="status-panel" role="status"><span className="loader"/> Gathering something delicious…</div>}
      {error && <div className="status-panel error-panel" role="alert"><p>{error}</p><button className="text-button" onClick={()=>load(query)}>Try again ↗</button></div>}
      {!loading && !error && recipes.length===0 && <div className="status-panel">No recipes found for “{query}”. Try another ingredient or cuisine.</div>}
      <div className="recipe-grid" ref={gridRef}>{recipes.map((recipe,index)=><RecipeCard key={recipe.id} recipe={recipe} index={index}/>)}</div>
      {!loading && !error && recipes.length<total && <div className="load-more-wrap"><button className="load-more" onClick={()=>load(query,recipes.length)}>Load more recipes <span>↓</span></button></div>}
    </section>
  </main>;
}
