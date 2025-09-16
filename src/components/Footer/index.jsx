import "./index.scss";
import airplan from "../../assets/airplan.svg";
export default function Footer() {
  return (
    <footer className="footer-section">
      
        <nav className="footer-nav">
          <ul className="footer-menu-list">
            <li className="footer-menu-item"> <a href="">Price</a></li>
            <li className="footer-menu-item"> <a href="">Distance</a></li>
            <li className="footer-menu-item"><a href="">Country</a></li>
          </ul>
        </nav>
     

      <div className="footer-flight-info">
        <div className="flight-icon">
          <img src={airplan} alt="icon" />
        </div>
        <p className="flight-title">Next flight</p>
        <p className="flight-airline">Lufthansa</p>
        <p className="flight-date">16, Feb</p>
        <p className="flight-time">18:25</p>
      </div>
    </footer>
  );
}
