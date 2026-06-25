import { useNavigate } from "react-router-dom";
import SectionTitle from "./SectionTitle";

function Categories() {
  const navigate = useNavigate();

  return (
    <section className="page-section">
      <SectionTitle first="Our" second="Categories" />

      <div className="cards">
        <div className="card">
          <div className="card-inner">
            <img
              src="/images/f3.jpg"
              alt="Vegetables"
              className="product-img"
            />

            <h2>Fresh Vegetables</h2>
            <p>Upto 45% Off</p>

            <button onClick={() => navigate("/categories/vegetables")}>
              Show More
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <img
              src="/images/dairy.jpg"
              alt="Dairy"
              className="product-img"
            />

            <h2>Dairy Products</h2>
            <p>Upto 45% Off</p>

            <button onClick={() => navigate("/categories/dairy")}>
              Show More
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <img
              src="/images/i1.png"
              alt="Fruits"
              className="product-img"
            />

            <h2>Fresh Fruits</h2>
            <p>Upto 45% Off</p>

            <button onClick={() => navigate("/categories/fruits")}>
              Show More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Categories;