import "./index.scss";
import falls from "../../assets/falls.png";
import out from "../../assets/out.svg";
import youtube from "../../assets/youtube.svg";
import airplan from "../../assets/airplan.svg";
import heart from "../../assets/heart.svg";
import heartred from "../../assets/heart.png";
import { useState } from "react";

export default function MultnomahFalls({ onBack }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="multnomah-section">
      <div className="multnomah-container">
        <div className="falls-left">
          <img src={falls} alt="Multnomah Falls" className="falls-img" />
          <a
            href="https://youtu.be/HmHSuGGFIWA?si=CXGtqIb_wl2jGEgb"
            target="_blank"
            rel="noopener noreferrer"
            className="video-link"
          >
            <div className="video-icon">
              <img src={youtube} alt="icon" />
            </div>
            <p className="watch-text">Watch the video</p>
          </a>
        </div>

        <div className="falls-right">
          <div className="multnomah-info">
            <div className="multnomah-texts">
              <p className="multnomah-title">
                The Multnomah <br /> Falls
              </p>
              <p className="multnomah-description">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod <br />
                tempor invidunt ut labore et dolore magna aliquyam erat, sed
                diam voluptua. At vero <br />
                eos et accusam et justo duo dolores et ea rebum. Stet
              </p>
              <p className="multnomah-location">
                The North Lake <br /> Iceland
              </p>
            </div>

            <div className="multnomah-icon" onClick={onBack}>
              <img src={out} alt="Close" />
            </div>
          </div>

          <div className="multnomah-features">
            <button className="multnomah-button">Included</button>
            <div className="feature-group">
              <p className="feature-text">5 days / 4 nights</p>
              <p className="feature-text">Travel guide</p>
              <p className="feature-text">Misc</p>
            </div>
            <div className="feature-group">
              <p className="feature-text">Dinner</p>
              <p className="feature-text" style={{ marginLeft: "65px" }}>
                Breakfast
              </p>
            </div>
          </div>

          <div className="flight-info">
            <img src={airplan} alt="icon" />
            <p className="flight-label">Next flight</p>
            <p className="flight-airline">Lufthansa</p>
            <p className="flight-date">16, Feb</p>
            <p className="flight-time">18:25</p>
          </div>

          <div className="price-info">
            <p className="price-label">As low as</p>
            <p className="price-amount">$240</p>
          </div>

          <div className="favorite">
            <button className="ticket-btn">Book now</button>
            <div className="favorite-action">
              <p className="favorite-text">Add to fav</p>
              <img
                src={liked ? heartred : heart}
                alt="icon"
                className={`favorite-icon ${liked ? "liked" : ""}`}
                onClick={() => setLiked(!liked)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
