import "./OrderSuccess.css";
import { useLocation, Link } from "react-router-dom";
import { generateInvoice } from "../utils/generateInvoice";

function OrderSuccess() {

  const { state } = useLocation();

  if (!state) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "100px" }}>
        No Order Found
      </h2>
    );
  }

  return (
    <section className="success">

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-text">
          Thank you for shopping with <strong>VIRELLO</strong>.
          Your order has been confirmed and will be processed shortly.
        </p>

        <div className="order-box">

          <div className="row">
            <span>Order ID</span>
            <strong>{state.orderId}</strong>
          </div>

          <div className="row">
            <span>Customer</span>
            <strong>{state.name}</strong>
          </div>

          <div className="row">
            <span>Payment</span>
            <strong>{state.payment}</strong>
          </div>

          <div className="row">
            <span>Total</span>
            <strong>
              ₹{Math.round(state.total).toLocaleString("en-IN")}
            </strong>
          </div>

        </div>

        <div className="success-buttons">

          <button
            className="download-btn"
            onClick={() => generateInvoice(state)}
          >
            Download Invoice
          </button>

          <Link to="/">
            <button className="continue-btn">
              Continue Shopping
            </button>
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;