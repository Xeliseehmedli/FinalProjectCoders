import { useState, useEffect, useContext } from "react";
import "./index.scss";
import cart from "../../assets/cart.svg";
import Cart from "../../pages/Cart";
import { LikesContext } from "../../contexts/LikesContext";

export default function Header() {
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { likedItems, like } = useContext(LikesContext);
  const total = likedItems.length + like.length;

  useEffect(() => {
    const handleScroll = () => {
      const firstSection = document.getElementById("stellar");
      if (firstSection)
        setScrolled(window.scrollY >= firstSection.offsetHeight);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "stellar",
        "blog",
        "toursection",
        "discover",
        "check-flights",
        "login",
        "register",
      ];
      let current = "";
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <div className="header-container">
        <div
          className={`burger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className="nav-left desktop">

          
          <ul className="nav-list">
            <li className={activeSection === "stellar" ? "active" : ""}>
              <a onClick={() => scrollTo("stellar")}>Stellar</a>
            </li>
             <li className={activeSection === "blog" ? "active" : ""}>
              <a onClick={() => scrollTo("blog")}>Blog</a>
            </li>
            <li className={activeSection === "toursection" ? "active" : ""}>
              <a onClick={() => scrollTo("toursection")}>Plan a trip</a>
            </li>
            <li className={activeSection === "discover" ? "active" : ""}>
              <a onClick={() => scrollTo("discover")}>Discover</a>
            </li>
            <li className={activeSection === "check-flights" ? "active" : ""}>
              <a onClick={() => scrollTo("check-flights")}>Check flights</a>
            </li>
          </ul>
        </nav>

        <nav className="nav-right desktop">
          <ul className="nav-list">
            <li className={activeSection === "login" ? "active" : ""}>
              <a href="/login">Login</a>
            </li>
            <li className={activeSection === "register" ? "active" : ""}>
              <a href="/register">Register</a>
            </li>
            <li>
              <div className="cart-trigger" onClick={() => setCartOpen(true)}>
                <img src={cart} alt="Cart" className="cart-icon" />
                <span className="cart-count">{total}</span>
              </div>
            </li>
          </ul>
        </nav>

        <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
          <ul>
            <li onClick={() => scrollTo("stellar")}>Stellar</li>
            <li onClick={() => scrollTo("blog")}>Blog</li>
            <li onClick={() => scrollTo("toursection")}>Plan a trip</li>
            <li onClick={() => scrollTo("discover")}>Discover</li>
            <li onClick={() => scrollTo("check-flights")}>Check flights</li>
            <li onClick={() => scrollTo("login")}>Login</li>
            <li onClick={() => scrollTo("register")}>Register</li>
          </ul>
        </div>
      </div>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  );
}
