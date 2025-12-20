import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-overlay">
                    <div className="product-details-summary">
                        <span>{product.abv} ABV</span>
                        <span>{product.format}</span>
                    </div>
                </div>
            </div>
            <div className="product-info">
                <p className="product-type">{product.type}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-pairing">
                    <strong>Maridaje:</strong> {product.pairing}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
