
import React from "react";
import DishCard from "./DishCard";
import "./DishList.css";

function DishList({ dishes, selectedDishes, addDish, removeDish, openModal, openDescriptionModal, onViewIngredients }) {
  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          selectedDishes={selectedDishes}
          addDish={addDish}
          removeDish={removeDish}
          openModal={openModal}
          openDescriptionModal={openDescriptionModal}
         
         onViewIngredients={() => onViewIngredients(dish)} 

        />
      ))}
    </div>
  );
}

export default DishList;
