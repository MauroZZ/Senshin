import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    SENSHIN
                </Link>

                <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <NavLink to="/products" className="nav-links" onClick={closeMenu}>
                            Productos
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/cocktails" className="nav-links" onClick={closeMenu}>
                            Cócteles
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/stories" className="nav-links" onClick={closeMenu}>
                            Historias
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/about" className="nav-links" onClick={closeMenu}>
                            Acerca
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/distilleries" className="nav-links" onClick={closeMenu}>
                            Destilerías
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/members" className="nav-links" onClick={closeMenu}>
                            Miembros
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <ThemeToggle />
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
