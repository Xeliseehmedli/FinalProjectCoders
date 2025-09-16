import "./index.scss";
import discover from "../../assets/discover.png";
import leftarrow from "../../assets/leftarrow.svg";
import rightarrow from "../../assets/rightarrow.svg";
import MultnomahFalls from "../MultnomahFalls/index";
import { useState } from "react";

export default function Discover() {
  const [showFalls, setShowFalls] = useState(false);

  const handleSlide = () => setShowFalls(true);
  const handleBack = () => setShowFalls(false);

  return (
    <section id="discover" className="discover-section">
      {/* Discover content */}
      <div className={`discover-image ${showFalls ? "hide" : ""}`}>
        <img src={discover} alt="Discover" className="bg-img" />
        <div className="discover-content">
          <p className="discover-title">Iceland</p>
          <div className="discover-navigation">
            <img src={leftarrow} alt="previous" className="nav-arrow" />
            <img
              src={rightarrow}
              alt="next"
              className="nav-arrow"
              onClick={handleSlide}
            />
          </div>
        </div>
        <div className="discover-text">
          <div className="discover-description">
            <p>
              We curate the best places to <br />
              stay around the world
            </p>
          </div>
          <div className="discover-location">
            <p>The North Lake</p>
            <p>Iceland</p>
          </div>
        </div>
      </div>

      {/* Multnomah Falls */}
    <div className={`multnomah-falls-container ${showFalls ? "slide-in" : "slide-out"}`}>
  <MultnomahFalls onBack={handleBack} />
</div>

    </section>
  );
}
