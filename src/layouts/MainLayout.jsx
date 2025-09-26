import "./MainLayout.scss";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LikesProvider } from "../contexts/LikesContext";

const MainLayout = () => {
  return (
    <LikesProvider>
      <div className="main-layout">
        <Header />
        <div className="content-layout">
          <div className="main-content">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
    </LikesProvider>
  );
};

export default MainLayout;
