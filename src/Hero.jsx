import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Fresh And <span>Organic</span> Products For You
        </h1>

        <p>
          Bringing nature's freshness to your home. Shop premium fruits,
  vegetables, and daily essentials with fast delivery and the
  best quality guaranteed.
        </p>

        <button onClick={() => navigate("/categories")}>
          Shop Now
        </button>
      </div>
    </section>
  );
}

export default Hero;