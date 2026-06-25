import { useNavigate } from "react-router-dom";

function Checkout({ cart }) {
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = total > 0 ? 50 : 0;

  function placeOrder(e) {
    e.preventDefault();

    alert(
      "🎉 Order Confirmed!\n\nThank you for shopping with GroCo.\n\nYour order has been placed successfully.\n\nExpected Delivery: Within 30 Mins 🚚"
    );

    navigate("/");
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form className="checkout-form" onSubmit={placeOrder}>
          <h2>Delivery Information</h2>

          <div className="row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>

          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="text" placeholder="Street Address" required />

          <div className="row">
            <input type="text" placeholder="City" required />
            <input type="text" placeholder="State" required />
            <input type="text" placeholder="ZIP Code" required />
          </div>

          <input type="text" placeholder="Country" required />

          <h3>Payment Method</h3>

          <label>
            <input type="radio" name="payment" defaultChecked />
            Credit / Debit Card
          </label>

          <label>
            <input type="radio" name="payment" />
            UPI
          </label>

          <label>
            <input type="radio" name="payment" />
            Cash on Delivery
          </label>

          <div className="promo">
            <input type="text" placeholder="Promo Code" />
            <button
              type="button"
              className="apply-btn"
              onClick={() => alert("Promo code applied successfully!")}
            >
              Apply
            </button>
          </div>

          <button type="submit" className="payment-btn">
            Complete Payment
          </button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cart.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            cart.map((item) => (
              <div className="summary-item" key={item.name}>
                <img src={item.img || item.image} alt={item.name} />

                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>

                <h4>₹{item.price * item.quantity}</h4>
              </div>
            ))
          )}

          <hr />

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{total}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>₹{shipping}</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{total + shipping}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;