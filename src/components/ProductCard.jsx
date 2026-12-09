
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />

        <h3>{product.title}</h3>
      </Link>

      <p>${product.price}</p>

      <p>
        ⭐ {product.rating.rate} / 5
        ({product.rating.count} reviews)
      </p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;

