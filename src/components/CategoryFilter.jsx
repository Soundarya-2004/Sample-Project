import '../App.css';
import { useState } from 'react';

function CategoryFilter({ setSelectedCategory }) {
  const categories = ["All", "Electronics", "Books", "Clothing"];
  const [activeCategory, setActiveCategory] = useState("All");

  const handleClick = (cat) => {
    setSelectedCategory(cat);
    setActiveCategory(cat);
  };

  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`filter-button ${cat === activeCategory ? "active" : ""}`}
          onClick={() => handleClick(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
