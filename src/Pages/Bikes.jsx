import { useState } from "react";
import { Link } from "react-router-dom";
import bikes from "../Data/Bikes";

function Bikes() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Street",
    "Sports",
    "Cruiser",
    "Adventure",
  ];

  const filteredBikes =
    category === "All"
      ? bikes
      : bikes.filter((bike) => bike.category === category);

  return (
    <section className="section bikes-page">
      <div className="section-title">
        <p>OUR BIKES</p>
        <h2>Choose Your Ride</h2>
      </div>

      <div className="filters">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={category === item ? "active-filter" : ""}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="bike-grid">
        {filteredBikes.map((bike) => (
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
    </section>
  );
}

export default Bikes;