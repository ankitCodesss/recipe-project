import { Route, Routes, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import PageMetadata from './components/PageMetadata';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import RecipeDetail from './pages/ReceipeDetail';
import NotFound from './pages/NotFound';
import Information from './pages/Information';

export default function App() {
  return <><PageMetadata /><CustomCursor /><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/recipe/:id" element={<RecipeDetail />} />
    {['about', 'contact', 'privacy'].map(page => <Route key={page} path={'/' + page} element={<Information page={page} />} />)}
    <Route path="*" element={<NotFound />} />
  </Routes><footer className="site-footer">
    <span>RECIPEFINDER</span><span>The art of taste, gathered in one place.</span>
    <nav className="footer-links" aria-label="Information"><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy</Link><a href="#top">Back to top ↑</a></nav>
  </footer></>;
}

