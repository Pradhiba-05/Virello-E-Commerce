import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { Toaster } from "react-hot-toast";
import "./index.css"
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
<CartProvider>
  <WishlistProvider>
    <App />
    <Toaster
      position="top-right"
      reverseOrder={false}
    />
  </WishlistProvider>
</CartProvider>
</ThemeProvider>

);