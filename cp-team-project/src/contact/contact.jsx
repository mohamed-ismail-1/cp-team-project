import { useState } from "react";
import "./contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "general",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      topic: "general",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Contact FreshMart Supermarket</h1>
        <p>Have a question about an order, product availability, or delivery? We are here to help.</p>
      </div>

      <div className="contact-container">
        {/* Store Information Card */}
        <div className="contact-info">
          <h2>Store Information</h2>

          <div className="info-item">
            <h3>Store Address</h3>
            <p>123 Green Market Road, Velachery, Chennai - 600042</p>
          </div>

          <div className="info-item">
            <h3>Customer Care</h3>
            <p>Phone: +91 98765 43210</p>
            <p>Email: support@https://example.com</p>
          </div>

          <div className="info-item">
            <h3>Opening Hours</h3>
            <p>Monday – Sunday: 7:00 AM – 10:30 PM</p>
            <p>Home Delivery: 8:00 AM – 9:30 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <h2>Send Us a Message</h2>

          {submitted && (
            <div className="success-banner">
              Thank you! Your message has been received. Our team will get back to you shortly.
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="topic">Inquiry Type</label>
              <select
                id="topic"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
              >
                <option value="general">General Inquiry</option>
                <option value="delivery">Home Delivery & Order Status</option>
                <option value="bulk">Bulk / Wholesale Order</option>
                <option value="feedback">Product Feedback / Complaint</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="How can we assist you today?"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
