import { useState } from "react";
import bikes from "../Data/Bikes";

function TestRide() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="test-ride-page">
      <div className="test-ride-content">
        <p>EXPERIENCE THE RIDE</p>

        <h1>Book Your<br />Test Ride</h1>

        <p>
          Feel the power, comfort and performance before
          making your decision.
        </p>
      </div>

      <form className="test-form" onSubmit={handleSubmit}>
        <input placeholder="Full Name" required />

        <input
          placeholder="Mobile Number"
          type="tel"
          required
        />

        <input
          placeholder="Email"
          type="email"
          required
        />

        <select required>
          <option value="">Select Bike</option>

          {bikes.map((bike) => (
            <option key={bike.id}>
              {bike.name}
            </option>
          ))}
        </select>

        <input type="date" required />

        <select required>
          <option value="">Preferred Time</option>
          <option>10:00 AM</option>
          <option>12:00 PM</option>
          <option>3:00 PM</option>
          <option>5:00 PM</option>
        </select>

        <button className="primary-btn">
          Book Test Ride
        </button>

        {submitted && (
          <div className="success">
            ✓ Test ride request submitted successfully!
          </div>
        )}
      </form>
    </section>
  );
}

export default TestRide;