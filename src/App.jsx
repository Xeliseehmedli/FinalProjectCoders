import { useState } from "react";
import Stellar from "./pages/Stellar/index";
import Discover from "./pages/Discover/index";
import CheckFlights from "./pages/CheckFlights/index";
import Blog from "./pages/Blog/index";
import Login from "./pages/Login/index";
import Register from "./pages/Register/index";
import Cart from "./pages/Cart/index";
import ToursSection from "./pages/TourSection/index";
import BookAll from "./pages/BookAll/index";
import "./App.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (tour) => {
    setCart((prev) => {
      if (!prev.find((item) => item.id === tour.id)) {
        return [...prev, tour];
      }
      return prev;
    });
  };

  const handleRemoveFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  const handleClearCart = () => setCart([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <>
                <Stellar />
                <ToursSection onAddToCart={handleAddToCart} />
                <Discover />
                <CheckFlights cart={cart} setCart={setCart} />

                <Blog />

                <Cart
                  items={cart}
                  onRemoveItem={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                />
              </>
            }
          />
          <Route
            path="cart"
            element={
              <Cart
                items={cart}
                onRemoveItem={handleRemoveFromCart}
                onClearCart={handleClearCart}
              />
            }
          />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book-all" element={<BookAll />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
