import { useState, useEffect } from "react";
import "./index.scss";

export default function Header() {
  const [activeSection, setActiveSection] = useState("");
    const [scrolled, setScrolled] = useState(false);
 useEffect(() => {
  const handleScroll = () => {
    const firstSection = document.getElementById("stellar"); // birinci səhifənin id-si
    if (firstSection) {
      const sectionHeight = firstSection.offsetHeight;

      if (window.scrollY >= sectionHeight) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "stellar",
        "plan-trip",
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
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = id;
          }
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
    }
  };

  return (
    <header className={scrolled ? "header scrolled" : "header"}>
      <div className="header-container">
        <nav className="nav-left">
          <ul className="nav-list">
            <li
              className={`nav-item-title  ${
                activeSection === "stellar" ? "active" : ""
              }`}
            >
              <a onClick={() => scrollTo("stellar")}>Stellar</a>
            </li>

            <li className={activeSection === "plan-trip" ? "active" : ""}>
              <a onClick={() => scrollTo("plan-trip")}>Plan a trip</a>
            </li>
            <li className={activeSection === "discover" ? "active" : ""}>
              <a onClick={() => scrollTo("discover")}>Discover</a>
            </li>
            <li className={activeSection === "check-flights" ? "active" : ""}>
              <a onClick={() => scrollTo("check-flights")}>Check flights</a>
            </li>
          </ul>
        </nav>

        <nav className="nav-right">
          <ul className="nav-list">
            <li className={activeSection === "login" ? "active" : ""}>
              <a onClick={() => scrollTo("login")}>Login</a>
            </li>
            <li className={activeSection === "register" ? "active" : ""}>
              <a onClick={() => scrollTo("register")}>Register</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
