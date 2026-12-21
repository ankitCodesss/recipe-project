import { Link } from 'react-router-dom';

export default function Information({ page }) {
  const email = import.meta.env.VITE_CONTACT_EMAIL?.trim();
  return <main className="detail-shell information-page">
    <Link to="/" className="back-link">← Back to the collection</Link>
    {page === 'about' && <>
      <p className="eyebrow">RECIPEFINDER</p><h1>About us</h1>
      <p>RecipeFinder is a collection of approachable recipes for everyday cooking. Browse breakfast ideas, comforting dinners and simple sides, with ingredient lists and step-by-step directions.</p>
      <p>Our local recipe collection is an editorial starting point. Cooking times are estimates and may vary with your equipment.</p>
      <Link className="text-button" to="/">Explore recipes ↗</Link>
    </>}
    {page === 'contact' && <>
      <p className="eyebrow">RECIPEFINDER</p><h1>Contact</h1>
      {email ? <><p>Have a recipe suggestion or a question? Send us an email.</p><a className="text-button" href={'mailto:' + email}>{email}</a></> :
      <p>Contact details are being prepared. Please check back soon.</p>}
    </>}
    {page === 'privacy' && <>
      <p className="eyebrow">RECIPEFINDER</p><h1>Privacy</h1>
      <p>This version of RecipeFinder lets you browse and search recipes without creating an account. Search terms and ingredient checkboxes are handled in the page.</p>
      <p>Recipe photos and fonts may load from external providers, including Unsplash and Google Fonts. Those providers may receive connection information such as your IP address when your browser requests their files.</p>
      <p>Older recipe links may request recipe information from DummyJSON. If advertising or analytics are added, this page should be updated to describe those services.</p>
      {email && <p>For privacy questions, email <a className="text-button" href={'mailto:' + email}>{email}</a>.</p>}
    </>}
  </main>;
}
