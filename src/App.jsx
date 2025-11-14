import { useState } from "react";
import { initialProducts } from "./data";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/CategoryFilter";
import Cart from "./components/Cart";
import './App.css';

function App() {
  const [products] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  return (
    <div className={`app-container ${cart.length === 0 ? "full-width" : ""}`}>
      <div className="main-content">
        <h1>🛍️ Product Store</h1>
        <CategoryFilter setSelectedCategory={setSelectedCategory} />
        <ProductList products={filteredProducts} addToCart={addToCart} />
      </div>
      {cart.length > 0 && <Cart cart={cart} removeFromCart={removeFromCart} />}
    </div>
  );
}

export default App;
