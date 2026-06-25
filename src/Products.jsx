import SectionTitle from "./SectionTitle";

function Products({ addToCart }) {
  const products = [
    {
      name: "Onion",
      image: "/images/onions.jpg",
      price: 40,
    },
    {
      name: "Orange",
      image: "/images/forange.jpg",
      price: 120,
    },
    {
      name: "Carrot",
      image: "/images/ocarrot.jpg",
      price: 60,
    },
    {
      name: " Green Apple",
      image: "/images/GREENAPPLE.jpg",
      price: 250,
    },
    {
      name: " Watermelon",
      image: "/images/wm.jpg",
      price: 45,
    },
    {
      name: " Brinjal",
      image: "/images/rinjal.jpg",
      price: 55,
    },
  ];

  return (
    <section className="page-section">
      <SectionTitle first="Our" second="Products" />

      <div className="cards">
        {products.map((item) => (
          <div className="card" key={item.name}>
            <div className="card-inner">
              <img
                src={item.image}
                alt={item.name}
                className="product-img"
              />

              <h2>{item.name}</h2>

              <p>₹{item.price} / kg</p>

              <div className="stars">★★★★☆</div>

              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;