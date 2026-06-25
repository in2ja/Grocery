import { useLocation, useNavigate } from "react-router-dom";

function ProductDetails({ addToCart }) {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  if (!product) {
    return (
      <section className="page-section">
        <h1>No Product Found</h1>
        <button onClick={() => navigate("/categories")}>Back</button>
      </section>
    );
  }

  return (
    <section className="details-page">
      <div className="details-top">
        <img src={product.img || product.image} alt={product.name} />

        <div className="details-content">
          <h1>Fresh {product.name}</h1>
          <p>Avain milk</p>

          <h2>₹{product.price}</h2>

          <p className="stars">★★★★☆</p>

          <button onClick={() => addToCart(product)}>🛒 Add to Cart</button>
          <button className="buy-btn" onClick={() => addToCart(product)}>
            Buy Now
          </button>
        </div>
      </div>

      <div className="product-details">
        <h3>Product Details</h3>
        <p>
          This product is fresh, organic, and carefully packed. Best quality
          guaranteed with fast delivery.
        </p>
      </div>

      <div className="product-review">
        <h3>Review</h3>

        <p>👤 Maheswari</p>
        <p>The product was so fresh. I received it perfectly.</p>
        <p className="stars">★★★★★</p>

        <p>👤 Arun</p>
        <p>Good quality and fast delivery.</p>
        <p className="stars">★★★★☆</p>
      </div>
    </section>
  );
}

export default ProductDetails;