import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';

const Stories = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const data = await dataService.getStories();
                setStories(data);
            } catch (error) {
                console.error("Error fetching stories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStories();
    }, []);

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="uppercase" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Historias</h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    El camino de Senshin a través del tiempo y la tradición.
                </p>
            </header>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando historias...</div>
            ) : (
                <div style={{ display: 'grid', gap: '3rem' }}>
                    {stories.map((story, index) => (
                        <div key={story.id} style={{
                            display: 'flex',
                            flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
                            backgroundColor: 'var(--color-card-bg)',
                            border: 'none',
                            boxShadow: 'var(--shadow-soft)',
                            borderRadius: '8px',
                            overflow: 'hidden'
                        }}>
                            <div style={{ flex: 1, minHeight: '300px', backgroundColor: 'var(--color-bg-secondary)' }}>
                                {/* Placeholder Image */}
                            </div>
                            <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <h2 style={{ marginBottom: '1rem', color: 'var(--color-text-primary)' }}>{story.title}</h2>
                                <p style={{ marginBottom: '1.5rem', fontStyle: 'italic', opacity: 0.8 }}>{story.snippet}</p>
                                <p style={{ lineHeight: 1.8 }}>{story.content}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Stories;
