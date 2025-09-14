
import React from "react";
import './IngredientModal.css';

function IngredientModal({ dish, onBack }) {
  if (!dish) return null;

  const ingredients = dish.ingredients || [];

  return (
    
    <div className="ingredient-page">
      
      <div className="ingredient-header-top">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2>Ingredient list</h2>
      </div>

      
      <div className="dish-info">
        <div className="dish-text">
          <h3>{dish.name}</h3>
          <p>{dish.description}</p>
        </div>
        <div className="dish-image">
          {dish.category?.image && <img src={dish.category.image} alt={dish.name} />}
        </div>
      </div>

      
      <div className="ingredient-list-section">
        <h4>Ingredients</h4>
        <p>For {dish.serving || 2} people</p>
        <hr />
        {ingredients.length > 0 ? (
          ingredients.map((ing, index) => (
            <div className="ingredient-row" key={index}>
              <span className="ingredient-name">{ing.name}</span>
              <span className="ingredient-quantity">{ing.quantity}</span>
            </div>
          ))
        ) : (
          <p>No ingredients available</p>
        )}
      </div>
    </div>
  );
}

export default IngredientModal;
