import "./index.scss";
import login from "../../assets/login.png";
import youtube from "../../assets/youtube.svg";
import Header from "../../components/Header/index";

export default function Stellar() {
  return (
    <div  className="login-section">
      <Header />
      <div id="stellar" className="login-background">
        <img src={login} alt="image" className="bg-img" />
        <div className="login-content">
          <p className="login-title">
            Discover the <br /> furthest
          </p>
          <p className="login-subtitle">
            Wafer dessert danish. Powder toffee cookie jelly beans bear <br />
            claw jelly-o gingerbread halvah. and
          </p>
          <div className="login-icon">
            <div className="youtube-icon">
              <a
                href="https://youtu.be/HmHSuGGFIWA?si=Yz_-Gg7jRDfP6zTB"
                target="_blank"
              >
                <img src={youtube} alt="icon" className="youtube-img" />
              </a>
            </div>
            <p className="login-watch">Watch the video</p>
          </div>
        </div>
      </div>
    </div>
  );
}
