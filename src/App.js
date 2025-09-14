
import React, { useState } from 'react';
import Filters from './components/Filters';
import DishCard from './components/DishCard';
import IngredientModal from './components/IngredientModal';
import Summary from './components/Summary';
import { dishes } from './data/mockDishes';

import './App.css';

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedMealType, setSelectedMealType] = useState("MAIN COURSE");
  const [vegFilter, setVegFilter] = useState(false);
  const [nonVegFilter, setNonVegFilter] = useState(false);
  const [selectedDish, setSelectedDish] = useState(null);
  const [ setIsModalOpen] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [viewingIngredients, setViewingIngredients] = useState(false);

  
  const [descriptionDish, setDescriptionDish] = useState(null);
  const [isDescriptionModalOpen, setIsDescriptionModalOpen] = useState(false);

  const filteredDishes = dishes.filter(d =>
    d.mealType === selectedMealType &&
    d.name.toLowerCase().includes(searchText.toLowerCase()) &&
    (!vegFilter || d.type === "VEG") &&
    (!nonVegFilter || d.type === "NON-VEG")
  );

   
  const openModal = (dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  
  const openDescriptionModal = (dish) => {
    setDescriptionDish(dish);
    setIsDescriptionModalOpen(true);
  };
  const closeDescriptionModal = () => {
    setDescriptionDish(null);
    setIsDescriptionModalOpen(false);
  };


  


const openIngredientsPage = (dish) => {
  
  setSelectedDish(dish);
  setViewingIngredients(true);
};


const closeIngredientsPage = () => {
  
  setSelectedDish(null);
  setViewingIngredients(false);
};


  
  const addDish = (dish) => {
    setSelectedDishes([...selectedDishes, dish]);
  };
  const removeDish = (dish) => {
    setSelectedDishes(prev => prev.filter(d => d.id !== dish.id));
  };
  

  return (
    <div className="App">
      <div className="container">
      
      <div className="search-container">
        <div className="search-box">
          
          <span className="fa fa-chevron-left"></span>
           <input
            type="text"
            placeholder="Search dish for your party..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
          </svg>
        </div>
      </div>

      
      <Filters
        selectedMealType={selectedMealType}
        setSelectedMealType={setSelectedMealType}
        vegFilter={vegFilter}
        setVegFilter={setVegFilter}
        nonVegFilter={nonVegFilter}
        setNonVegFilter={setNonVegFilter}
        selectedDishes={selectedDishes}
      />

      
      <div className="dish-section">
        
        {filteredDishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            openModal={openModal}
            addDish={addDish}
            removeDish={removeDish}
            selectedDishes={selectedDishes}
            openDescriptionModal={openDescriptionModal} 
            onViewIngredients={() => openIngredientsPage(dish)} 


          />
        ))}
      </div>

      
{isDescriptionModalOpen && descriptionDish && (
  <div className="description-modal-backdrop">
    <div className="description-modal-content">
      
      <img
        src={descriptionDish.category.image}
        alt={descriptionDish.name}
        className="modal-dish-image"
      />

      
      <div className="dish-details modal-dish-details">
        <div className="title-row">
          
          <div className="title-row">
          <h4 className="dish-title">{descriptionDish.name}</h4>
          <div className={`veg-indicator ${descriptionDish.type.toUpperCase() === 'VEG' ? 'veg' : 'nonveg'}`}></div>
        </div>

          
          {selectedDishes.find(d => d.id === descriptionDish.id) ? (
            <button
              className="modal-add-remove-btn remove"
              onClick={() => removeDish(descriptionDish)}
            >
              Remove
            </button>
          ) : (
            <button
              className="modal-add-remove-btn add"
              onClick={() => addDish(descriptionDish)}
            >
              Add +
            </button>
          )}
        </div>

        
        <p className="dish-description">{descriptionDish.description}</p>

        
        <button className="ingredient-btn" onClick={() => openIngredientsPage(descriptionDish)}>Ingredients</button>


        
        <button className="modal-close-btn" onClick={closeDescriptionModal}>
          Close
        </button>
      </div>
    </div>
  </div>
)}


    
      
      {viewingIngredients && selectedDish && (<>
      <IngredientModal dish={selectedDish} onBack={closeIngredientsPage} />
        </>
      )}
      
      <Summary selectedDishes={selectedDishes} />
      </div>
    </div>
  );
}

export default App;
