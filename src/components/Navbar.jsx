import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return <header className="nav-wrap" id="top"><nav className="navbar" aria-label="Main navigation"><Link to="/" className="wordmark"><span className="brand-mark" aria-hidden="true">✳</span> RecipeFinder</Link><span className="nav-note">THE ART OF TASTE</span><NavLink to="/" className="nav-home">Discover <span aria-hidden="true">↗</span></NavLink></nav></header>;
}
