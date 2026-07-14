import "./Checkout.css";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const total = cart.reduce(
    (sum, item) => sum + item.price * 86,
    0
  );

  return (

    <section className="checkout">

      <h1>Checkout</h1>

      <div className="checkout-container">

        <div className="customer-details">

          <h2>Customer Details</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <textarea
            rows="5"
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>

          <h2>Payment Method</h2>

          <div className="payment-option">
            <input
              type="radio"
              id="cod"
              name="payment"
              checked={payment === "Cash on Delivery"}
              onChange={() => setPayment("Cash on Delivery")}
            />
            <label htmlFor="cod">Cash on Delivery</label>
          </div>

          <div className="payment-option">
            <input
              type="radio"
              id="upi"
              name="payment"
              checked={payment === "UPI"}
              onChange={() => setPayment("UPI")}
            />
            <label htmlFor="upi">UPI</label>
          </div>

          <div className="payment-option">
            <input
              type="radio"
              id="card"
              name="payment"
              checked={payment === "Credit Card"}
              onChange={() => setPayment("Credit Card")}
            />
            <label htmlFor="card">Credit Card</label>
          </div>

        </div>

        <div className="order-summary">

          <h2>Order Summary</h2>

          {
            cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item, index) => (
                <div className="summary-item" key={index}>

                  <span>{item.title}</span>

                  <span>
                    ₹{Math.round(item.price * 86).toLocaleString("en-IN")}
                  </span>

                </div>
              ))
            )
          }

          <hr />

          <h3>
            Total
            <span>
              ₹{Math.round(total).toLocaleString("en-IN")}
            </span>
          </h3>

          <button
            className="place-order"
            onClick={() => {

              if (!name || !email || !phone || !address) {
                alert("Please fill all customer details.");
                return;
              }

              // Generate Order ID
              const orderId = "VR" + Date.now();

              navigate("/order-success", {
                state: {
                  orderId,
                  name,
                  email,
                  phone,
                  address,
                  payment,
                  cart,
                  total
                }
              });

            }}
          >
            Place Order
          </button>

        </div>

      </div>

    </section>

  );

}

export default Checkout;