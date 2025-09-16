import "./index.scss";
import banthai1 from "../../assets/banthai1.png";
import banthai2 from "../../assets/banthai2.png";
import heart from "../../assets/heart.svg";
import heartred from "../../assets/heart.png";
import { useState } from "react";
import CheckFlightsContuine from "../CheckFlightsContuine";
export default function CheckFlights() {
  const [liked1, setLiked1] = useState(false);
  const [liked2, setLiked2] = useState(false);
  return (
    <section id="check-flights" className="hotels-section">
      <div className="hotel-block">
        <div className="hotel-description">
          <p className="hotel-title">
            We did the hardwork, <br /> you just be picky
          </p>
          <p className="hotel-text">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam{" "}
            <br />
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam{" "}
            <br />
            erat, sed diam voluptua. At vero eos et
          </p>
        </div>

        <div className="hotel-card">
          <div className="hotel-image">
            <img src={banthai1} alt="hotel" />
          </div>

          <div className="hotel-info">
            <div className="hotel-details">
              <h3 className="hotel-name">Ban Thai</h3>
              <p className="hotel-location">Silom Soi 4, Bangkok</p>
            </div>
            <div className="hotel-rating">
              <h3>4.6</h3>
            </div>
          </div>

          <div className="hotel-includes">
            <button className="includes-btn">Included</button>
            <div className="includes-list">
              <p className="include-item">Free Wifi</p>
              <p className="include-item">Swimming Pool</p>
            </div>
          </div>

          <div className="hotel-price-favorite">
            <div className="hotel-price">
              <p className="price-label">As low as</p>
              <p className="price-value">$300</p>
            </div>
            <div className="hotel-favorite">
              <img
                src={liked1 ? heartred : heart}
                onClick={() => setLiked1(!liked1)}
                alt="Favorite"
                className={`favorite-icon ${liked1 ? "liked" : ""}`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hotel-block">
        <div className="hotel-card">
          <div className="hotel-image">
            <img src={banthai2} alt="hotel" />
          </div>

          <div className="hotel-info">
            <div className="hotel-details">
              <h3 className="hotel-name">Ban Thai</h3>
              <p className="hotel-location">Silom Soi 4, Bangkok</p>
            </div>
            <div className="hotel-rating">
              <h3>4.6</h3>
            </div>
          </div>

          <div className="hotel-includes">
            <button className="includes-btn">Included</button>
            <div className="includes-list">
              <p className="include-item">Free Wifi</p>
              <p className="include-item">Swimming Pool</p>
            </div>
          </div>

          <div className="hotel-price-favorite">
            <div className="hotel-price">
              <p className="price-label">As low as</p>
              <p className="price-value">$300</p>
            </div>
            <div className="hotel-favorite">
              <img
                src={liked2 ? heartred : heart}
                onClick={() => setLiked2(!liked2)}
                alt="Favorite"
                className={`favorite-icon ${liked2 ? "liked" : ""}`}
              />
            </div>
          </div>
        </div>

        <div className="hotel-description">
  <div className="hotel-description-content">
    <p className="hotel-title-suit">
      Choose what suits <br />
      you the most.
    </p>
    <p className="hotel-text">
      Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam <br />
      nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam <br />
      erat, sed diam voluptua. At vero eos et
    </p>
  </div>

  <div className="hotel-description-action">
    <button className="hotel-learn-btn">Learn more</button>
  </div>
</div>

      </div>
       <CheckFlightsContuine />
    </section>
  );
}
