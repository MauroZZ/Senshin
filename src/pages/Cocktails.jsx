import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import CocktailItem from '../components/features/CocktailItem';

const Cocktails = () => {
    const [cocktails, setCocktails] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCocktails = async () => {
            try {
                const data = await dataService.getCocktails();
                setCocktails(data);
            } catch (error) {
                console.error("Error fetching cocktails:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCocktails();
    }, []);

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="uppercase" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Mixología Senshin</h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Descubre cómo nuestros destilados pueden transformar un cóctel. Recetas diseñadas para resaltar la pureza y complejidad de Senshin.
                </p>
            </header>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando recetas...</div>
            ) : (
                <div className="cocktail-list">
                    {cocktails.map(cocktail => (
                        <CocktailItem key={cocktail.id} cocktail={cocktail} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Cocktails;
