import "./WhyChooseUs.css";
import { FaShippingFast, FaShieldAlt, FaHeadset, FaUndo } from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="why">
      <h2>Why Shop With Us?</h2>

      <div className="why-grid">

        <div className="why-card">
          <FaShippingFast className="why-icon" />
          <h3>Fast Delivery</h3>
          <p>Free shipping across India on eligible orders.</p>
        </div>

        <div className="why-card">
          <FaShieldAlt className="why-icon" />
          <h3>Secure Payment</h3>
          <p>100% secure payment with trusted gateways.</p>
        </div>

        <div className="why-card">
          <FaHeadset className="why-icon" />
          <h3>24/7 Support</h3>
          <p>Our support team is always here to help you.</p>
        </div>

        <div className="why-card">
          <FaUndo className="why-icon" />
          <h3>Easy Returns</h3>
          <p>Simple 7-day return and refund policy.</p>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;