import ProductCard from "./ProductCard";

function Products({ productName, addToCart }) {
  return (
    <div className="box middle">
      <h3>Products List</h3>

      
      <ProductCard 
        productName={productName}
        addToCart={addToCart}
      />
    </div>
  );
}

export default Products;
