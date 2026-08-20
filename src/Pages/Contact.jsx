function Contact() {
  return (
    <section className="contact">
      <div className="contact-info">
        <p>GET IN TOUCH</p>
        <h1>Visit Our Showroom</h1>

        <h3>RiderX Motors</h3>
        <p>📍 123 Main Road, Chennai, Tamil Nadu</p>
        <p>📞 +91 98765 43210</p>
        <p>✉ info@riderxmotors.com</p>

        <p>
          Monday – Saturday: 9:00 AM – 8:00 PM
          <br />
          Sunday: 10:00 AM – 6:00 PM
        </p>
      </div>

      <form className="contact-form">
        <input placeholder="Full Name" />
        <input placeholder="Email" type="email" />
        <input placeholder="Mobile Number" />
        <textarea placeholder="Your Message"></textarea>

        <button className="primary-btn">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;