function ProductCard({ productName, addToCart }) {
  return (
    <div className="box child">
      <h4>{productName}</h4>
      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
