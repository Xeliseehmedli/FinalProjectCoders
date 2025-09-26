import React, { useState } from "react";
import "./index.scss";
import lasvegas from "../../assets/lasvegas.jpg";
import rome from "../../assets/rome.jpg";
import paris from "../../assets/paris.jpg";
import newyork from "../../assets/newyork.jpg";
import london from "../../assets/london.jpg";
import florence from "../../assets/florence.jpg";
import barcelona from "../../assets/barcelona.jpg";
import oahu from "../../assets/oahu.jpg";

export default function Blog() {
  const [feedbackState, setFeedbackState] = useState(null);
  const [dislikeText, setDislikeText] = useState("");
  const [dislikeSubmitted, setDislikeSubmitted] = useState(false);

  const handleLikeClick = () => {
    setFeedbackState("liked");
  };

  const handleDislikeClick = () => {
    setFeedbackState("disliked");
  };

  const handleDislikeSubmit = () => {
    if (dislikeText.trim() !== "") {
      setDislikeSubmitted(true);
    }
  };

  return (
    <div className="main-container" id="blog">
      {/* Destinations Section */}
      <div className="destinations-section">
        <div className="destinations-row">
          <div className="destination-card">
            <img src={lasvegas} alt="Las Vegas" />
            <a
              href="https://en.wikipedia.org/wiki/Las_Vegas"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Las Vegas
            </a>
          </div>
          <div className="destination-card">
            <img src={rome} alt="Rome" />
            <a
              href="https://en.wikipedia.org/wiki/Rome"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Rome
            </a>
          </div>
          <div className="destination-card">
            <img src={paris} alt="Paris" />
            <a
              href="https://az.wikipedia.org/wiki/Paris"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Paris
            </a>
          </div>
          <div className="destination-card">
            <img src={newyork} alt="New York" />
            <a
              href="https://en.wikipedia.org/wiki/New_York_City"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              New York
            </a>
          </div>
        </div>
        <div className="destinations-row">
          <div className="destination-card">
            <img src={london} alt="London" />
            <a
              href="https://en.wikipedia.org/wiki/London"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              London
            </a>
          </div>
          <div className="destination-card">
            <img src={florence} alt="Florence" />
            <a
              href="https://en.wikipedia.org/wiki/Florence"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Florence
            </a>
          </div>
          <div className="destination-card">
            <img src={barcelona} alt="Barcelona" />
            <a
              href="https://en.wikipedia.org/wiki/Barcelona"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Barcelona
            </a>
          </div>
          <div className="destination-card">
            <img src={oahu} alt="Oahu" />
            <a
              href="https://en.wikipedia.org/wiki/Oahu"
              target="_blank"
              rel="noopener noreferrer"
              className="destination-name"
            >
              Oahu
            </a>
          </div>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="feedback-section-container">
        <div className="feedback-section">
          {feedbackState === null && (
            <>
              <p>Was this page helpful?</p>
              <div className="feedback-buttons">
                <button onClick={handleLikeClick} className="feedback-button">
                  👍
                </button>
                <button
                  onClick={handleDislikeClick}
                  className="feedback-button"
                >
                  👎
                </button>
              </div>
            </>
          )}

          {feedbackState === "liked" && <p>Thank you for your feedback!</p>}

          {feedbackState === "disliked" && (
            <>
              {!dislikeSubmitted ? (
                <div className="dislike-feedback">
                  <p>How can we improve this page?</p>
                  <input
                    type="text"
                    placeholder="Your feedback..."
                    className="feedback-input"
                    value={dislikeText}
                    onChange={(e) => setDislikeText(e.target.value)}
                  />
                  <button
                    onClick={handleDislikeSubmit}
                    className="button"
                    disabled={dislikeText.trim() === ""}
                  >
                    Submit
                  </button>
                </div>
              ) : (
                <p>Thank you for your feedback!</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
