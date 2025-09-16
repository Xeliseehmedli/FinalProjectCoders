import { useState } from "react";
import Stellar from "./pages/Stellar/index";
import Plan from "./pages/Plan/index";
import Discover from "./pages/Discover/index";
import CheckFlights from "./pages/CheckFlights/index";
import Footer from "./components/Footer/index";
import Login from "./pages/Login/index";
import Register from "./pages/Register/index";
import "./App.css";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <>
                <Stellar />
                <Plan />
                <Discover />
                <CheckFlights />
              </>
            }
          />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
