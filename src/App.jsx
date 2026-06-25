import "./App.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import ScrollToTop from "./ScrollToTop";
import Checkout from "./Checkout";

import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Features from "./Features";
import Products from "./Products";
import Categories from "./Categories";
import CategoryItems from "./CategoryItems";
import ProductDetails from "./ProductDetails";
import Cart from "./Cart";
import Reviews from "./Reviews";
import Blog from "./Blog";
import Footer from "./Footer";
import Login from "./Login";
import Signup from "./Signup";
import Contact from "./Contact";

function HomePage({ addToCart }) {
  return (
    <>
      <Hero />
      <Features />
      <Products addToCart={addToCart} />
      <Categories />
      <Reviews />
      <Blog />
    </>
  );
}

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    const exist = cart.find((item) => item.name === product.name);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    alert(product.name + " added to cart");
  }

  function increaseQty(name) {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQty(name) {
    setCart(
      cart.map((item) =>
        item.name === name && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  function removeItem(name) {
    setCart(cart.filter((item) => item.name !== name));
  }

  return (
    <>
      <ScrollToTop />

      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<HomePage addToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/categories" element={<CategoryItems addToCart={addToCart} />} />
        <Route path="/categories/:type" element={<CategoryItems addToCart={addToCart} />} />
        <Route path="/product-details" element={<ProductDetails addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          }
        />
        <Route path="/reviews" element={<Reviews />} />
        <Route
  path="/checkout"
  element={<Checkout cart={cart} />}
/>
        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;