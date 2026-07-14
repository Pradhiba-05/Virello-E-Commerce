import "./About.css";

function About() {
  return (
    <section className="about">

      <h1>About VIRELLO</h1>

      <p className="intro">
        VIRELLO is a modern e-commerce platform designed to deliver a seamless,
        secure, and enjoyable online shopping experience. We combine elegant
        design with smart technology to help customers discover quality products
        with ease.
      </p>

      <div className="about-grid">

        <div className="about-card">
          <h2> Our Mission</h2>
          <p>
            To make online shopping simple, fast, and reliable by offering
            carefully selected products and an intuitive user experience.
          </p>
        </div>

        <div className="about-card">
          <h2> Our Vision</h2>
          <p>
            To become a trusted destination where innovation meets convenience,
            making shopping enjoyable for everyone.
          </p>
        </div>

        <div className="about-card">
          <h2> Why Choose Us?</h2>
          <p>
            ✔ Premium Quality Products<br />
            ✔ Secure Shopping<br />
            ✔ Fast Delivery<br />
            ✔ Customer Satisfaction<br />
            ✔ Modern Shopping Experience
          </p>
        </div>

      </div>

    </section>
  );
}

export default About;