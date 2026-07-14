import "./Contact.css";

function Contact() {
  return (
    <section className="contact">

      <h1>Contact Us</h1>

      <p>
        We'd love to hear from you. Whether you have a question, feedback,
        or need assistance, our team is here to help.
      </p>

      <div className="contact-container">

        <div className="contact-info">
  <h2>Let's Connect</h2>

  <p>
    <strong>📍 Address</strong><br />
    Coimbatore, Tamil Nadu, India
  </p>

  <p>
    <strong>📧 Email</strong><br />
    support@virello.com
  </p>




          <p><strong>🕒 Working Hours</strong><br />
          Monday - Saturday<br />
          9:00 AM - 6:00 PM</p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;