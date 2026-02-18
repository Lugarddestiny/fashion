import { useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ShopPage from "./pages/Shop";
import ProductDetailsPage from "./pages/ProductDetails";
import CollectionPage from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import { CartProvider } from "./context/CartContext";
import CartPage from "./pages/Cart";
import CheckoutPage from "./pages/CheckOut";
import OrderConfirmationPage from "./pages/OrderConfirm";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <CartProvider>
      <BrowserRouter>
        {/* https://demo.theme-sky.com/yobazar/ */}
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/collections" element={<CollectionPage />} />
          <Route path="/collections/:id" element={<CollectionDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order-confirmation"
            element={<OrderConfirmationPage />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
