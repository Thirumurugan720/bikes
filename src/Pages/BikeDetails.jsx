import { Link, useParams } from "react-router-dom";
import bikes from "../Data/Bikes";

function BikeDetails() {
  const { id } = useParams();

  const bike = bikes.find((item) => item.id === Number(id));

  if (!bike) {
    return <h2 className="not-found">Bike Not Found</h2>;
  }

  return (
    <section className="details">
      <div className="details-image">
        <img src={bike.image} alt={bike.name} />
      </div>

      <div className="details-content">
        <small>{bike.category}</small>

        <h1>{bike.name}</h1>

        <h2>{bike.price}</h2>

        <div className="specs">
          <div>
            <b>{bike.engine}</b>
            <span>Engine</span>
          </div>

          <div>
            <b>{bike.mileage}</b>
            <span>Mileage</span>
          </div>

          <div>
            <b>{bike.power}</b>
            <span>Power</span>
          </div>

          <div>
            <b>{bike.torque}</b>
            <span>Torque</span>
          </div>
        </div>

        <h3>Key Features</h3>

        <ul>
          {bike.features.map((feature) => (
            <li key={feature}>✓ {feature}</li>
          ))}
        </ul>

        <Link to="/test-ride" className="primary-btn">
          Book Test Ride
        </Link>
      </div>
    </section>
  );
}

export default BikeDetails;