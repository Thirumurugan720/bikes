function Services() {
  const services = [
    ["🔧", "Bike Service", "Complete periodic maintenance and servicing."],
    ["⚙️", "Engine Service", "Professional engine inspection and repair."],
    ["🛢️", "Oil Change", "Genuine engine oil replacement."],
    ["🛑", "Brake Service", "Brake inspection and replacement."],
    ["🔋", "Battery Service", "Battery testing and replacement."],
    ["🛡️", "Insurance", "Easy bike insurance assistance."],
  ];

  return (
    <section className="section">
      <div className="section-title">
        <p>WHAT WE OFFER</p>
        <h2>Our Services</h2>
      </div>

      <div className="service-grid">
        {services.map(([icon, title, text]) => (
          <div className="service-card" key={title}>
            <div className="service-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;