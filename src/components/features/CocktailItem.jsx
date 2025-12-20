import './CocktailItem.css';

const CocktailItem = ({ cocktail }) => {
    return (
        <div className="cocktail-item">
            <div className="cocktail-image-container">
                {/* Placeholder for actual image */}
                <div className="cocktail-placeholder-img">
                    <span>{cocktail.name[0]}</span>
                </div>
            </div>
            <div className="cocktail-content">
                <div className="cocktail-header">
                    <h3 className="cocktail-name">{cocktail.name}</h3>
                    <span className="cocktail-difficulty">{cocktail.difficulty}</span>
                </div>
                <p className="cocktail-desc">{cocktail.description}</p>

                <div className="cocktail-details">
                    <div className="cocktail-section">
                        <h4>Ingredientes</h4>
                        <ul>
                            {cocktail.ingredients.map((ing, idx) => (
                                <li key={idx}>{ing}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="cocktail-section">
                        <h4>Preparación</h4>
                        <p>{cocktail.preparation}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CocktailItem;
