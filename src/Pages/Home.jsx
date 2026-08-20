import { Link } from "react-router-dom";
import bikes from "../Data/Bikes";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-small">WELCOME TO RIDERX MOTORS</p>

          <h1>
            RIDE
            <br />
            <span>BEYOND</span>
            <br />
            LIMITS
          </h1>

          <p>
            Discover powerful performance, advanced technology
            and unforgettable riding experiences.
          </p>

          <div>
            <Link to="/bikes" className="primary-btn">
              Explore Bikes
            </Link>

            <Link to="/test-ride" className="secondary-btn">
              Book Test Ride
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <h2>50+</h2>
          <p>Bike Models</p>
        </div>

        <div>
          <h2>25K+</h2>
          <p>Happy Riders</p>
        </div>

        <div>
          <h2>15+</h2>
          <p>Years Experience</p>
        </div>

        <div>
          <h2>40+</h2>
          <p>Service Centers</p>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>OUR COLLECTION</p>
          <h2>Explore Our Bikes</h2>
          <span>
            Find the perfect bike built for your style and lifestyle.
          </span>
        </div>

        <div className="bike-grid">
          {bikes.map((bike) => (
            <div className="bike-card" key={bike.id}>
              <img src={bike.image} alt={bike.name} />

              <div className="bike-info">
                <small>{bike.category}</small>
                <h3>{bike.name}</h3>

                <p>{bike.engine} | {bike.mileage}</p>

                <h4>{bike.price}</h4>

                <Link to={`/bikes/${bike.id}`}>
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="center">
          <Link to="/bikes" className="primary-btn">
            View All Bikes
          </Link>
        </div>
      </section>

      <section className="why">
        <div>
          <p>WHY RIDERX</p>
          <h2>Built For Every Rider</h2>
        </div>

        <div className="why-grid">
          <div>
            <h3>🏍 Genuine Bikes</h3>
            <p>100% genuine and certified motorcycles.</p>
          </div>

          <div>
            <h3>💰 Best Price</h3>
            <p>Competitive pricing and special offers.</p>
          </div>

          <div>
            <h3>💳 Easy Finance</h3>
            <p>Flexible EMI and finance options.</p>
          </div>

          <div>
            <h3>🔧 Trusted Service</h3>
            <p>Professional service by trained technicians.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;