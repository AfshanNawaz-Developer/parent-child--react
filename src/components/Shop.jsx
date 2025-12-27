import { useState } from "react";
import Products from "./Products";

function Shop() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="box parent">
      <h2>🛒 Shopping Page</h2>
      <p>Cart Items: {cartCount}</p>

      <Products 
        productName="Eyeshadow palette"
        addToCart={addToCart}
      />
    </div>
  );
}

export default Shop;
