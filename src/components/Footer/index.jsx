import "./index.scss";
import instagram from "../../assets/instagram .png";
import tiktok from "../../assets/tiktok.png";
import facebook from "../../assets/facebook.png";
import youtube from "../../assets/youtube.png";
export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="container">
          <nav className="footer-social-nav">
            <ul className="footer-social-list">
              <li className="footer-social-item">
                <img src={facebook} alt="Facebook" />
                <a href="#"></a>
              </li>
              <li className="footer-social-item">
                <img src={instagram} alt="Instagram" />
                <a href="#"></a>
              </li>
              <li className="footer-social-item">
                <img src={tiktok} alt="TikTok" />
                <a href="#"></a>
              </li>
              <li className="footer-social-item">
                <img src={youtube} alt="YouTube" />
                <a href="#"></a>
              </li>
            </ul>
          </nav>
          <div className="link-nav">
            <nav className="footer-links-nav">
              <ul className="footer-links-list">
                <li className="footer-link-item">Help Center</li>
                <li className="footer-link-item">
                  Privacy and Cookies Statement
                </li>
                <li className="footer-link-item">About Blog</li>
              </ul>
            </nav>

            <nav className="footer-links-nav">
              <ul className="footer-links-list">
                <li className="footer-link-item">Careers</li>
                <li className="footer-link-item">Sitemap</li>
                <li className="footer-link-item">Supplier Sign Up</li>
              </ul>
            </nav>

            <nav className="footer-links-nav">
              <ul className="footer-links-list">
                <li className="footer-link-item">Travel Agents</li>
                <li className="footer-link-item">Become an Affiliate</li>
                <li className="footer-link-item">News</li>
              </ul>
            </nav>

            <nav className="footer-links-nav">
              <ul className="footer-links-list">
                <li className="footer-link-item"> Travel Blog</li>
                <li className="footer-link-item">Accessibility</li>
              </ul>
            </nav>
          </div>
          <div className="line"></div>
          <div className="footer-bottom">
            <p className="footer-copyright">© 1997-2025 Travel, Inc.</p>
            <p className="footer-terms">Terms & Conditions</p>
            <p className="footer-how-it-works">How Blog works</p>
            <p className="footer-cookie-consent">Cookie Consent</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
