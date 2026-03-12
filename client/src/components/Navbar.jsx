import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar({ variant = 'public' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 100);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 bg-white z-50 transition-all duration-300 ${scrolled ? 'py-2 shadow-md' : 'py-4 shadow-soft'}`}>
      {/* Scroll progress */}
      <div id="scroll-progress" />
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'} className="text-primary text-3xl font-bold no-underline">
            Motherly
          </Link>

          {/* Desktop nav links */}
          {variant === 'public' && (
            <ul className="hidden md:flex list-none gap-8 m-0">
              {[['home','Home'],['stages','Stages'],['resources','Resources'],['articles','Articles'],['community','Community'],['faq','FAQ']].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)} className="text-gray-700 font-medium hover:text-primary transition-colors bg-transparent border-none cursor-pointer text-base">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {variant === 'dashboard' && (
            <ul className="hidden md:flex list-none gap-8 m-0">
              <li><Link to="/dashboard" className="text-gray-700 font-medium hover:text-primary transition-colors no-underline">Dashboard</Link></li>
              <li><Link to="/chatbot" className="text-gray-700 font-medium hover:text-primary transition-colors no-underline">Ask AI</Link></li>
              <li><button onClick={() => scrollTo('faq')} className="text-gray-700 font-medium hover:text-primary transition-colors bg-transparent border-none cursor-pointer text-base">FAQ</button></li>
              <li><Link to="/profile" className="text-gray-700 font-medium hover:text-primary transition-colors no-underline">Profile</Link></li>
            </ul>
          )}

          {/* Auth area */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-gray-600 text-sm font-medium">Welcome, <span className="text-primary font-semibold">{user.name?.split(' ')[0]}</span>!</span>
                <button onClick={handleLogout} className="px-6 py-2 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-6 py-2 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all no-underline">Sign In</Link>
                <Link to="/signup" className="px-6 py-2 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-medium hover:-translate-y-0.5 hover:shadow-softlg transition-all no-underline">Sign Up</Link>
              </>
            )}
          </div>

          {/* Hamburger */}
          <button className="flex md:hidden flex-col gap-1 cursor-pointer bg-transparent border-none p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-primary rounded transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-6 h-0.5 bg-primary rounded transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-primary rounded transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border-color">
            <ul className="list-none flex flex-col gap-3 mt-4">
              {variant === 'public' && [['home','Home'],['stages','Stages'],['resources','Resources'],['articles','Articles'],['community','Community'],['faq','FAQ']].map(([id, label]) => (
                <li key={id}><button onClick={() => scrollTo(id)} className="text-gray-700 font-medium hover:text-primary bg-transparent border-none cursor-pointer text-base">{label}</button></li>
              ))}
              {variant === 'dashboard' && (
                <>
                  <li><Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium hover:text-primary no-underline">Dashboard</Link></li>
                  <li><Link to="/chatbot" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium hover:text-primary no-underline">Ask AI</Link></li>
                  <li><Link to="/profile" onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium hover:text-primary no-underline">Profile</Link></li>
                </>
              )}
            </ul>
            <div className="flex gap-3 mt-4">
              {user ? (
                <button onClick={handleLogout} className="px-6 py-2 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all">Logout</button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="px-5 py-2 rounded-full border-2 border-primary text-primary font-medium hover:bg-primary hover:text-white transition-all no-underline text-sm">Sign In</Link>
                  <Link to="/signup" onClick={() => setMenuOpen(false)} className="px-5 py-2 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white font-medium transition-all no-underline text-sm">Sign Up</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
