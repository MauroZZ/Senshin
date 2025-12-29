import './Hero.css';

import { useState, useEffect } from 'react';
import { dataService } from '../../services/dataService';
import './Hero.css';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadHeroProducts = async () => {
            try {
                const products = await dataService.getProducts();
                // Take first 4 or logic to select best products
                setSlides(products.slice(0, 4));
            } catch (error) {
                console.error("Failed to load hero products", error);
            } finally {
                setLoading(false);
            }
        };
        loadHeroProducts();
    }, []);

    useEffect(() => {
        if (slides.length === 0) return;
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    if (loading) return <div className="hero-section" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Cargando...</div>;
    if (!slides || slides.length === 0) return null;

    const currentProduct = slides[currentSlide];

    return (
        <div className="hero-section">
            {slides.map((product, index) => (
                <div
                    key={product.id}
                    className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url(${product.image})`
                    }}
                >
                    <div className="hero-content">
                        <h2 className="hero-subtitle-slide">{product.type.toUpperCase()}</h2>
                        <h1 className="hero-title slide-title">{product.name}</h1>
                        <p className="hero-description">{product.description}</p>
                        <div className="hero-actions">
                            <a href={`/products`} className="btn-hero">Ver Detalles</a>
                        </div>
                    </div>
                </div>
            ))}

            <button className="nav-btn prev-btn" onClick={prevSlide}>&#10094;</button>
            <button className="nav-btn next-btn" onClick={nextSlide}>&#10095;</button>

            <div className="hero-dots">
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    ></span>
                ))}
            </div>

            <div className="scroll-indicator">
                <span></span>
            </div>
        </div>
    );
};

export default Hero;
