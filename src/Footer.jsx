import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBasketShopping } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

function Footer() {
  function subscribe() {
    alert(
      "🎉 Thank you for subscribing!\n\nYou have successfully subscribed to the GroCo Newsletter.\nYou'll receive our latest offers, discounts, and grocery updates."
    );
  }

  return (
    <footer className="footer">

      {/* Company */}
      <div>
        <div className="footer-logo">
          <FontAwesomeIcon icon={faBasketShopping} />
          <span>GroCo</span>
        </div>

        <p>
          Fresh groceries delivered to your doorstep. Shop premium fruits,
          vegetables, dairy products, and everyday essentials at affordable
          prices.
        </p>

        <div className="social">
          <span>
            <FontAwesomeIcon icon={faFacebookF} />
          </span>

          <span>
            <FontAwesomeIcon icon={faTwitter} />
          </span>

          <span>
            <FontAwesomeIcon icon={faInstagram} />
          </span>

          <span>
            <FontAwesomeIcon icon={faLinkedinIn} />
          </span>
        </div>
      </div>

      {/* Contact */}
      <div>
        <h2>Contact Info</h2>

        <p>📞 +91 98765 43210</p>
        <p>☎ +91 87654 32109</p>
        <p>📧 support@groco.com</p>
        <p>📍 Tirunelveli, Tamil Nadu</p>
      </div>

      {/* Quick Links */}
      <div>
        <h2>Quick Link</h2>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/">Home</Link>
        </p>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/features">Features</Link>
        </p>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/products">Products</Link>
        </p>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/categories">Categories</Link>
        </p>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/reviews">Review</Link>
        </p>

        <p className="quick-item">
          <span className="arrow">➜</span>
          <Link to="/blog">Blog</Link>
        </p>
      </div>

      {/* Newsletter */}
      <div>
        <h2>Newsletter</h2>

        <p>
          Subscribe to receive the latest offers, discounts and grocery
          updates.
        </p>

        <input
          type="email"
          placeholder="Enter Your Email"
        />

        <button onClick={subscribe}>
          Subscribe
        </button>
      </div>

      {/* Copyright */}
      <div
        style={{
          gridColumn: "1 / -1",
          textAlign: "center",
          marginTop: "30px",
          borderTop: "1px solid #ccc",
          paddingTop: "20px",
        }}
      >
        <p
          style={{
            color: "#2e7d32",
            fontWeight: "bold",
          }}
        >
          © 2026 GroCo Grocery. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;