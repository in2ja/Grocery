import { useNavigate } from "react-router-dom";

function Cart({ cart, increaseQty, decreaseQty, removeItem }) {

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="page-section">
      <h1 className="cart-title">My Cart</h1>

      {cart.length === 0 ? (
        <h2 className="empty-cart">Your cart is empty</h2>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item.name}>
                <img
                  src={item.image || item.img}
                  alt={item.name}
                />

                <div>
                  <h2>{item.name}</h2>

                  <p>Price: ₹{item.price}</p>

                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item.name)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQty(item.name)}>
                      +
                    </button>
                  </div>

                  <p>
                    Total: ₹{item.price * item.quantity}
                  </p>

                  <button onClick={() => removeItem(item.name)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="payment-box">
            <h2>Total Amount: ₹{total}</h2>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;