import React from 'react';
import './Summary.css';

function Summary({ selectedDishes }) {
  return (
    <div className="summary">
      <div>Total Dish Selected {selectedDishes.length}</div>
      <button>Continue</button>
    </div>
  );
}

export default Summary;
