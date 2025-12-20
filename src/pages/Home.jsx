import Hero from '../components/features/Hero';

const Home = () => {
    return (
        <>
            <Hero />
            <section className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--color-accent-gold)' }}>
                    ESENCIA PURA
                </h2>
                <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--color-text-secondary)' }}>
                    Senshin representa la armonía entre la tradición milenaria y la innovación moderna.
                    Cada botella cuenta una historia de dedicación, paciencia y respeto por la naturaleza.
                    Descubre el sabor de la perfección artesanal.
                </p>
            </section>

            <section style={{ backgroundColor: 'var(--color-bg-secondary)', padding: '6rem 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h3 className="uppercase" style={{ marginBottom: '3rem', letterSpacing: '4px' }}>Destacados</h3>
                    {/* Placeholder for featured products slider or grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)' }}>
                            <h4 style={{ marginBottom: '1rem' }}>JUNMAI GINJO</h4>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Sake Premium</p>
                            <a href="/products" style={{ color: 'var(--color-accent-gold)', borderBottom: '1px solid var(--color-accent-gold)' }}>Ver Detalles</a>
                        </div>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)' }}>
                            <h4 style={{ marginBottom: '1rem' }}>BOTANICAL GIN</h4>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Gin Artesanal</p>
                            <a href="/products" style={{ color: 'var(--color-accent-gold)', borderBottom: '1px solid var(--color-accent-gold)' }}>Ver Detalles</a>
                        </div>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)' }}>
                            <h4 style={{ marginBottom: '1rem' }}>HARMONY BLEND</h4>
                            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>Whisky Japonés</p>
                            <a href="/products" style={{ color: 'var(--color-accent-gold)', borderBottom: '1px solid var(--color-accent-gold)' }}>Ver Detalles</a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
