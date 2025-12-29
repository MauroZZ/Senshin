import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

const Distilleries = () => {
    const [distilleries, setDistilleries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDistilleries = async () => {
            try {
                const data = await dataService.getDistilleries();
                setDistilleries(data);
            } catch (error) {
                console.error("Error fetching distilleries:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDistilleries();
    }, []);

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="uppercase" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Nuestras Destilerías</h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Donde la magia sucede. Visitamos el corazón (kokoro) de nuestra producción.
                </p>
            </header>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando destilerías...</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
                    {distilleries.map(place => (
                        <div key={place.id} style={{
                            backgroundColor: 'var(--color-card-bg)',
                            border: 'none',
                            padding: '2rem',
                            boxShadow: 'var(--shadow-soft)',
                            borderRadius: '8px'
                        }}>
                            <div style={{
                                height: '200px',
                                backgroundColor: 'var(--color-bg-secondary)',
                                marginBottom: '1.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--color-text-secondary)'
                            }}>
                                IMAGEN
                            </div>
                            <h2 style={{ color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>{place.name}</h2>
                            <h4 style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem', fontWeight: 400 }}>{place.location}</h4>
                            <p style={{ marginBottom: '1rem' }}>{place.description}</p>
                            <p style={{ fontSize: '0.9rem' }}>
                                <strong style={{ color: 'var(--color-accent-gold)' }}>Especialidad:</strong> {place.specialty}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Distilleries;
