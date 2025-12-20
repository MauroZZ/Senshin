import { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import ProductCard from '../components/features/ProductCard';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await dataService.getProducts();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 className="uppercase" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Colección Senshin</h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                    Explora nuestra selección de destilados artesanales. Cada botella es una obra de arte, elaborada con pasión y precisión.
                </p>
            </header>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>Cargando catálogo...</div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Products;
