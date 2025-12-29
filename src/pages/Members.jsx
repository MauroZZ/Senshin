import { useState } from 'react';

const Members = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            // API call would go here
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <div style={{
                maxWidth: '600px',
                margin: '0 auto',
                backgroundColor: 'var(--color-card-bg)',
                padding: '3rem',
                textAlign: 'center',
                border: 'none',
                boxShadow: 'var(--shadow-soft)',
                borderRadius: '8px'
            }}>
                <h1 className="uppercase" style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-accent-gold)' }}>Club Senshin</h1>
                <p style={{ marginBottom: '2rem' }}>
                    Únete a nuestra comunidad para acceder a lanzamientos exclusivos, eventos de cata privados y noticias sobre nuestras destilerías.
                </p>

                {subscribed ? (
                    <div style={{ padding: '2rem', backgroundColor: 'rgba(212, 175, 55, 0.1)', border: '1px solid var(--color-accent-gold)' }}>
                        <h3>¡Gracias por unirte!</h3>
                        <p>Pronto recibirás noticias nuestras.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <input
                                type="email"
                                placeholder="Tu correo electrónico"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    backgroundColor: 'var(--color-card-bg)',
                                    border: '1px solid var(--color-border)',
                                    color: 'var(--color-text-primary)',
                                    fontSize: '1rem'
                                }}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                            Suscribirse
                        </button>
                        <p style={{ fontSize: '0.8rem', marginTop: '1rem', opacity: 0.6 }}> No enviamos spam. Puedes darte de baja en cualquier momento.</p>
                    </form>
                )}
            </div>
        </div>
    );
};
export default Members;
