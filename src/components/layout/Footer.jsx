import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container container">
                <div className="footer-brand">
                    <h2 className="footer-logo">SENSHIN</h2>
                    <p className="footer-tagline">Artesanía líquida. Espíritu avanzado.</p>
                </div>

                <div className="footer-links">
                    <div className="footer-column">
                        <h3>Explorar</h3>
                        <ul>
                            <li><a href="/products">Productos</a></li>
                            <li><a href="/cocktails">Cócteles</a></li>
                            <li><a href="/stories">Historias</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Compañía</h3>
                        <ul>
                            <li><a href="/about">Acerca</a></li>
                            <li><a href="/distilleries">Destilerías</a></li>
                            <li><a href="/members">Miembros</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Social</h3>
                        <ul className="social-links">
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Facebook</a></li>
                            <li><a href="#">Twitter</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-legal container">
                <div className="legal-warning">
                    <span className="warning-icon">!</span>
                    <p>PROHIBIDA SU VENTA A MENORES DE 18 AÑOS.</p>
                </div>
                <p className="copyright">© {new Date().getFullYear()} Senshin. Todos los derechos reservados. Beber con moderación.</p>
            </div>
        </footer>
    );
};

export default Footer;
