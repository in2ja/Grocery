import SectionTitle from "./SectionTitle";

function Blog() {
  const blogs = [
    { image: "/images/grocery img. 39.png" },
    { image: "/images/grocery img. 37.png" },
    { image: "/images/grocery img. 38.png" },
  ];

  return (
    <section className="page-section">
      <SectionTitle first="Our" second="Blog" />

      <div className="cards">
        {blogs.map((item, index) => (
          <div className="blog-card" key={index}>
            <img src={item.image} alt="Blog" />

            <div className="blog-info">
              <p>👤 By Admin &nbsp;&nbsp; 📅 1st May, 2021</p>
              <hr/>

              <h2>
                Fresh And Organic vegetables And Fruits
              </h2>

              <p>
                Discover the benefits of fresh organic vegetables and fruits.
  Packed with vitamins, minerals, and natural goodness, they help
  keep your family healthy while adding freshness and flavor to
  every meal..
              </p>

              <button>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;