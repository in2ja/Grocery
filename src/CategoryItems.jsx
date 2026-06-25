import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function CategoryItems({ addToCart }) {
  const [search, setSearch] = useState("");
  const { type } = useParams();

const getCategory = () => {
  if (type === "vegetables") return "Vegetables";
  if (type === "fruits") return "Fruits";
  if (type === "dairy") return "Dairy Products";
  if (type === "meat") return "Fresh Meats";
  return "All";
};

const [selected, setSelected] = useState(getCategory());
  const navigate = useNavigate();

  const products = [
    { name: "Tomato", img: "/images/tom.jpg", cat: "Vegetables", price: 89 },
    { name: "Cucumber", img: "/images/cucu.jpg", cat: "Vegetables", price: 75 },
    { name: "Ladies Finger", img: "/images/lf.jpg", cat: "Vegetables", price: 60 },
    { name: "Potato", img: "/images/pota.jpg", cat: "Vegetables", price: 45 },
    { name: "Cabbage", img: "/images/cabb.jpg", cat: "Vegetables", price: 50 },
    { name: "Brinjal", img: "/images/rinjal.jpg", cat: "Vegetables", price: 55 },
    { name: "Carrot", img: "/images/ocarrot.jpg", cat: "Vegetables", price: 70 },
    { name: "Broccoli", img: "/images/bro.jpg", cat: "Vegetables", price: 120 },
    { name: "Garlic", img: "/images/gar.jpg", cat: "Vegetables", price: 140 },

    { name: "Orange", img: "/images/forange.jpg", cat: "Fruits", price: 120 },
    { name: "Green Apple", img: "/images/GREENAPPLE.jpg", cat: "Fruits", price: 250 },
    { name: "Watermelon", img: "/images/wm.jpg", cat: "Fruits", price: 45 },    
    { name: "Grapes", img: "/images/grapes.jpg", cat: "Fruits", price: 100 },
    { name: "JackFruit", img: "/images/jf.jpg", cat: "Fruits", price: 600 },
    { name: "Mango", img: "/images/amngo.jpg", cat: "Fruits", price: 90 },

    { name: "Milk", img: "/images/milk.jpg", cat: "Dairy Products", price: 35 },
    { name: "Ghee", img: "/images/ghee.jpg", cat: "Dairy Products", price: 150 },
    { name: "Butter", img: "/images/butter.jpg", cat: "Dairy Products", price: 90 },
     { name: "Yogurt", img: "/images/yogurt.jpg", cat: "Dairy Products", price: 46 },
    { name: "Curd", img: "/images/curd.jpg", cat: "Dairy Products", price: 15 },
    { name: "Paneer", img: "/images/paneer.jpg", cat: "Dairy Products", price: 190 },

    { name: "Mutton", img: "/images/mutton.jpg", cat: "Fresh Meats", price: 1200 },
    { name: "Chicken", img: "/images/chicken.jpg", cat: "Fresh Meats", price: 280 },
    { name: "Beef", img: "/images/Beef.jpg", cat: "Fresh Meats", price: 300 },
    { name: "Crab", img: "/images/crab.jpg", cat: "Fresh Meats", price: 450 },
    { name: "Fish", img: "/images/fish.jpg", cat: "Fresh Meats", price: 388 },
    { name: "Prawns", img: "/images/prawn.jpg", cat: "Fresh Meats", price: 870 },
  ];

  const filteredProducts = products.filter((item) => {
    const categoryMatch = selected === "All" || item.cat === selected;
    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <section className="category-page">
      <div className="category-sidebar">
        <h2>Categories</h2>
        <p className="down">▼</p>

        <h4 onClick={() => setSelected("All")}>All</h4>
        <h4 onClick={() => setSelected("Vegetables")}>Vegetables</h4>
        <h4 onClick={() => setSelected("Fruits")}>Fruits</h4>
        <h4 onClick={() => setSelected("Dairy Products")}>Dairy Products</h4>
        <h4 onClick={() => setSelected("Fresh Meats")}>Fresh Meats</h4>
      </div>

      <div className="category-right">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-products">
          {filteredProducts.map((item) => (
            <div
              className="category-card"
              key={item.name}
              onClick={() => navigate("/product-details", { state: item })}
            >
              <span className="heart">❤</span>

              <img src={item.img} alt={item.name} />

              <h3>₹{item.price}</h3>
              <h2>{item.name}</h2>
              <p>Organic & Fresh </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                }}
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryItems;