
function ProductCard({ image, name, price }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} width="200" height="200" />

      <h3>{name}</h3>

      <p>₹{price}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
