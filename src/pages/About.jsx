const About = () => {
    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 className="uppercase" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Sobre Senshin</h1>
                </header>

                <section style={{ marginBottom: '3rem' }}>
                    <h2 style={{ color: 'var(--color-accent-gold)', marginBottom: '1rem' }}>Nuestra Filosofía</h2>
                    <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
                        Senshin (洗心) significa "limpiar el espíritu" o "mente pura". Esta filosofía guía cada paso de nuestro proceso.
                        Creemos que para crear algo verdaderamente excepcional, uno debe acercarse al arte con un corazón puro y una mente despejada.
                    </p>
                    <p style={{ fontSize: '1.1rem' }}>
                        No buscamos la producción masiva, sino la perfección en cada lote pequeño.
                    </p>
                </section>

                <section style={{ marginBottom: '3rem', padding: '2rem', border: '1px solid var(--color-accent-gold)', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Valores</h3>
                    <ul style={{ listStyle: 'none' }}>
                        <li style={{ marginBottom: '0.5rem' }}>✦ Respeto por la Naturaleza</li>
                        <li style={{ marginBottom: '0.5rem' }}>✦ Paciencia en el proceso</li>
                        <li style={{ marginBottom: '0.5rem' }}>✦ Innovación sobre Tradición</li>
                        <li>✦ Transparencia y Honestidad</li>
                    </ul>
                </section>
            </div>
        </div>
    );
};
export default About;
