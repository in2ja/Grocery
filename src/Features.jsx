import SectionTitle from "./SectionTitle";

function Features() {
  return (
    <section id="features" className="page-section">
      <SectionTitle first="Our" second="Features" />

      <div className="cards">

        <div className="card">
          <div className="card-inner">
            <img
              src="/images/f3.jpg"
              alt="Fresh Organic"
              className="feature-img"
            />

            <h2>Fresh And Organic</h2>

            <p>
             We deliver handpicked farm-fresh fruits and vegetables that are 100% fresh, healthy, and naturally grown for your family.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <img
              src="/images/f1.jpg"
              alt="Free Delivery"
              className="feature-img"
            />

            <h2>Free Delivery</h2>

            <p>
            Enjoy fast and free doorstep delivery on every order. Fresh groceries delivered safely and on time, every time.
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-inner">
            <img
              src="/images/f2.jpg"
              alt="Easy Payment"
              className="feature-img"
            />

            <h2>Easy Payment</h2>

            <p>
             Shop with confidence using secure and hassle-free payment options including UPI, cards, net banking, and cash on delivery.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Features;