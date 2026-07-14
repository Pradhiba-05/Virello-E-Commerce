import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";
import { Link } from "react-router-dom";
function Cart() {

  
const {
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} = useContext(CartContext);


  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <section className="cart-page">

      <h1>Shopping Cart</h1>

      {cart.map((item, index) => (
      <div className="cart-info">

    <h3>{item.title}</h3>

    <h2>
        ₹{Math.round(item.price * 86).toLocaleString("en-IN")}
    </h2>

    <div className="quantity">

        <button onClick={() => decreaseQuantity(item.id)}>
            -
        </button>

        <span>{item.quantity}</span>

        <button onClick={() => increaseQuantity(item.id)}>
            +
        </button>

    </div>

    <button
        className="remove-btn"
        onClick={() => removeFromCart(item.id)}
    >
        Remove
    </button>

    

</div>
        

      ))}
<div className="checkout-summary">

  <h2>
    Total : ₹{
      cart
        .reduce(
          (total, item) =>
            total + item.price * item.quantity * 86,
          0
        )
        .toLocaleString("en-IN")
    }
  </h2>

<Link to="/checkout">
    <button className="checkout-btn">
    Proceed to Checkout
    </button>
</Link>

</div>


    </section>
  );   
}

export default Cart;