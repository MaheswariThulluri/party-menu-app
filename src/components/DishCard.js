
import React from 'react';
import './DishCard.css';

function DishCard({ dish, openModal, addDish, removeDish, selectedDishes, openDescriptionModal, onViewIngredients }) {
  const quantity = selectedDishes.filter(d => d.id === dish.id).length;

  const handleAddRemove = () => {
    if (quantity === 0) {
      addDish(dish);
    } else {
      removeDish(dish);
    }
  };

  return (
    <div className="dish-card">
      <div className="dish-details">
        <div className="title-row">
          <h4 className="dish-title">{dish.name}</h4>
          <div className={`veg-indicator ${dish.type.toUpperCase() === 'VEG' ? 'veg' : 'nonveg'}`}></div>
        </div>

        <p className="dish-description">
          {dish.description.length > 60 ? (
            <>
              {dish.description.substring(0, 50)}
              <span
                className="read-more"
                onClick={() => openDescriptionModal(dish)}
                style={{ color: 'orange', cursor: 'pointer', marginLeft: '4px' }}
              >
                Read more
              </span>
            </>
          ) : (
            dish.description
          )}
        </p>

        {}
       <button className="ingredient-btn" onClick={() => onViewIngredients(dish)}>
  Ingredients
</button>


        
      </div>

      <div className="dish-image-wrapper">
        <img src={dish.category.image} alt={dish.name} className="dish-image" />
        <button className={`image-btn ${quantity > 0 ? 'remove' : ''}`} onClick={handleAddRemove}>
          {quantity > 0 ? 'Remove' : 'Add +'}
        </button>
      </div>
    </div>
  );
}

export default DishCard;
