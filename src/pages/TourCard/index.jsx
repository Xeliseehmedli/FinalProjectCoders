import { useContext, useState } from "react";
import "./index.scss";
import heart from "../../assets/heart.svg";
import heartred from "../../assets/heart.png";
import { LikesContext } from "../../contexts/LikesContext";

export default function TourCard({ tour, onFavoriteChange }) {
  const { likedItems, addLikedItem } = useContext(LikesContext);
  const isLikeExist = likedItems.some((item) => item.id === tour.id);
  const [fallingHearts, setFallingHearts] = useState([]);

  const handleHeartClick = () => {
    addLikedItem(tour);
  };
  return (
    <div className="tour-card">
      <div className="tour-image">
        <img src={tour.image} alt={tour.name} />
      </div>

      <div className="tour-details">
        <div className="tour-info">
          <h3 className="tour-name">{tour.name}</h3>
          <p className="tour-location">{tour.location}</p>
          <p className="tour-fav">Add to fav</p>
        </div>

        <div className="tour-price">
          <p className="price-amount">${tour.price}</p>
          <p className="price-text">As low as</p>
          <div className="price-fav-icon" onClick={handleHeartClick}>
            <img
              src={isLikeExist ? heartred : heart}
              alt="Favorite"
              className={`favorite-icon ${isLikeExist ? "liked" : ""}`}
            />
          </div>
        </div>
      </div>

      {fallingHearts.map((heartId) => (
        <div key={heartId} className="falling-heart">
          <img src={heartred} alt="" />
        </div>
      ))}
    </div>
  );
}
