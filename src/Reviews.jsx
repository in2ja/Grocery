import SectionTitle from "./SectionTitle";
function Reviews() {
  const reviews = [
    {
      image: "/images/p1.jpg",
      name: "Lily",
      review:
        "Excellent quality vegetables. Fresh and organic products every time.",
      stars: "★★★★★",
    },
    {
      image: "/images/p2.jpg",
      name: "Maria",
      review:
        "Fast delivery and good packaging. Highly recommended for families.",
      stars: "★★★★☆",
    },
    {
      image: "/images/p3.jpg",
      name: "David",
      review:
        "Affordable prices and fresh fruits. Customer service is very good.",
      stars: "★★★☆☆",
    },
  ];

  return (
    <section className="page-section">
      <SectionTitle first="Customer's" second="Review" />

      <div className="cards">
        {reviews.map((item, index) => (
          <div className="review-card" key={index}>
            <img src={item.image} alt={item.name} />

            <p>{item.review}</p>

            <h2>{item.name}</h2>

            <p className="stars">{item.stars}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;