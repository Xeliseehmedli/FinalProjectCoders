import "./index.scss";
import greatreefs from "../../assets/greatreefs.png";
import blueriver from "../../assets/blueriver.png";
import heart from "../../assets/heart.svg";
import heartred from "../../assets/heart.png";
import { useState } from "react";
export default function Plan() {
  const [liked1,setLiked1]=useState(false)
  const [liked2,setLiked2]=useState(false)
  return (
    <section id="plan-trip" className="tours-section">
      <div className="tours-wrapper">
        <div className="tours-intro">
          <p className="tours-title">
            Hand picked tours <br />
            for your
          </p>
          <span className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam{" "}
            <br />
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam{" "}
            <br />
            erat, sed diam voluptua. At vero eos et.
          </span>
        </div>

        <div className="tour-card">
          <div className="tour-image">
            <img src={blueriver} alt="Blue River" />
          </div>
          <div className="tour-details">
            <div className="tour-info">
              <p className="tour-name">Blue River</p>
              <p className="tour-location">North Lake, Iceland</p>
              <p className="tour-fav">Add to fav</p>
            </div>
            <div className="tour-price">
              <p className="price-amount">$329</p>
              <p className="price-text">As low as</p>
              <div className="price-fav-icon">
                <img src={liked1?heartred : heart}
                onClick={() => setLiked1(!liked1)} alt="Favorite"
                className={   `favorite-icon ${liked1 ? "liked" : " "}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="tours-container">
        <div className="tour-card">
          <div className="tour-image">
            <img src={greatreefs} alt="Great Reefs" />
          </div>
          <div className="tour-details">
            <div className="tour-info">
              <p className="tour-name">Great Reefs</p>
              <p className="tour-location">North Lake, Iceland</p>
              <p className="tour-fav">Add to fav</p>
            </div>
            <div className="tour-price">
              <p className="price-amount">$169</p>
              <p className="price-text">As low as</p>
              <div className="price-fav-icon">
                <img src={liked2?heartred : heart} 
                 onClick={() => setLiked2(!liked2)} alt="Favorite"
                className={   `favorite-icon ${liked2 ? "liked" : " "}`} />
              </div>
            </div>
          </div>
        </div>
        <div className="tours-intro">
          <p className="tours-title">
            Choose what suits <br />
            you the most.
          </p>
          <span className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam{" "}
            <br />
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam{" "}
            <br />
            erat, sed diam voluptua. At vero eos et.
          </span>
        </div>
      </div>
    </section>
  );
}
