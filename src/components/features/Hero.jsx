import './Hero.css';

const Hero = () => {
    return (
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">SENSHIN</h1>
                <p className="hero-subtitle">El espíritu de la montaña. Destilado con pureza.</p>
                <div className="hero-actions">
                    <a href="/products" className="btn-hero">Descubrir Colección</a>
                    <a href="/stories" className="btn-hero-outline">Nuestra Historia</a>
                </div>
            </div>
            <div className="scroll-indicator">
                <span></span>
            </div>
        </div>
    );
};

export default Hero;
