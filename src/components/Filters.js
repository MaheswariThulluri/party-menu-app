import React from 'react';
import './Filters.css';

const mealTypes = ["starter", "main course", "dessert", "sides"];

function Filters({ 
  selectedMealType, 
  setSelectedMealType, 
  vegFilter, 
  setVegFilter, 
  nonVegFilter, 
  setNonVegFilter, 
  selectedDishes 
}) {

  const countForType = (type) =>
    selectedDishes.filter(dish => dish.mealType.toUpperCase() === type.toUpperCase()).length;

  const selectedCount = countForType(selectedMealType);

  const handleVegToggle = () => {
    if (vegFilter) setVegFilter(false);
    else { setVegFilter(true); setNonVegFilter(false); }
  };

  const handleNonVegToggle = () => {
    if (nonVegFilter) setNonVegFilter(false);
    else { setNonVegFilter(true); setVegFilter(false); }
  };

  return (
    <div className="filters">

      <div className="meal-types">
        {mealTypes.map((type) => (
          <button
            key={type}
            className={selectedMealType.toUpperCase() === type.toUpperCase() ? "selected" : ""}
            onClick={() => setSelectedMealType(type.toUpperCase())} 
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}{" "}
            <span className="count">{countForType(type)}</span>
          </button>
        ))}
      </div>

      <div className="meal-selection-line">
        <p className="meal-selected-text">
          {selectedMealType.charAt(0).toUpperCase() + selectedMealType.slice(1).toLowerCase()} Selected ({selectedCount})
        </p>

        <div className="veg-nonveg">
          <div
            className={`single-toggle toggle veg-toggle ${vegFilter ? "active" : ""}`}
            onClick={handleVegToggle}
          >
            <div className="toggle-thumb"></div>
            <span className="toggle-label">Veg</span>
          </div>

          <div
            className={`single-toggle toggle nonveg-toggle ${nonVegFilter ? "active" : ""}`}
            onClick={handleNonVegToggle}
          >
            <div className="toggle-thumb"></div>
            <span className="toggle-label">Non-Veg</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filters;
