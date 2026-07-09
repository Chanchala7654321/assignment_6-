
import "./ProductCard.css";
function ProductCard({ product, onAddToCart }) {
    return (
      <div className="product-card">
        <img src={product.thumbnail} alt={product.title} />
  
        <h3>{product.title}</h3>
  
        <p>${product.price}</p>
  
        <button onClick={() => onAddToCart(product.id)}>
          Add To Cart
        </button>
      </div>
    );
  }
  
  export default ProductCard;