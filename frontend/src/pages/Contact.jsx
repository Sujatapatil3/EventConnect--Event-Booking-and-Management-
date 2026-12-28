
import { useState } from "react";
import API from "../services/api";

export default function Contact() {

  // Store inquiry form details
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Update form fields
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Submit inquiry to backend
  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await API.post("/inquiries", formData);

      setSuccess("Your inquiry has been submitted successfully!");

      // Clear form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (err) {
      console.error("Inquiry submission error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to submit your inquiry. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page-content contact-page">

      <span className="eyebrow">GET IN TOUCH</span>

      <h1>Contact Us</h1>

      <p className="contact-intro">
        Have a question or need assistance?
        We'd love to hear from you.
      </p>

      {/* Existing contact information */}
      <div className="contact-cards">

        <div className="contact-card">
          <h3>Email Support</h3>
          <p>support@eventconnect.com</p>
        </div>

        <div className="contact-card">
          <h3>Phone Support</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-card">
          <h3>Location</h3>
          <p>Maharashtra, India</p>
        </div>

      </div>

      {/* Existing support note */}
      <div className="contact-note">
        <h2>We're Here to Help!</h2>
        <p>
          Contact our support team for questions about
          events, bookings, or your account.
        </p>
      </div>

      {/* New inquiry form */}
      <div className="inquiry-section">

        <h2>Send Us an Inquiry</h2>

        <p>Fill out the form below and we'll get back to you.</p>

        <form className="inquiry-form" onSubmit={handleSubmit}>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Enter inquiry subject"
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            rows="5"
            required
          />

          {success && (
            <p className="inquiry-success">{success}</p>
          )}

          {error && (
            <p className="inquiry-error">{error}</p>
          )}

          <button
            type="submit"
            className="inquiry-submit-btn"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Inquiry"}
          </button>

        </form>

      </div>

    </section>
  );
}
