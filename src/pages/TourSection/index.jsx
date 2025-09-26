
import { useContext } from "react";
import TourCard from "../TourCard";
import Cart from "../Cart";
import "./index.scss";
import blueriver from "../../assets/blueriver.png";
import greatreefs from "../../assets/greatreefs.png";
import { LikesContext } from "../../contexts/LikesContext";

const tours = [
  { id: "1", name: "Blue River", location: "North Lake, Iceland", price: 329, image: blueriver },
  { id: "2", name: "Great Reefs", location: "North Lake, Iceland", price: 169, image: greatreefs },
];

export default function ToursSection() {
  const { likedItems, setLikedItems } = useContext(LikesContext);

  const handleFavoriteChange = (tourId) => {
    const tour = tours.find((t) => t.id === tourId);
    if (!tour) return;

    setLikedItems((prev) =>
      prev.some((item) => item.id === tourId) ? prev.filter((item) => item.id !== tourId) : [...prev, tour]
    );
  };

  const handleRemoveFromCart = (tourId) => setLikedItems((prev) => prev.filter((item) => item.id !== tourId));
  const handleClearCart = () => setLikedItems([]);

  return (
    <section id="toursection" className="tours-section">
      <Cart items={likedItems} onRemoveItem={handleRemoveFromCart} onClearCart={handleClearCart} />

      <div className="tours-wrapper">
        <div className="tours-intro">
          <h2 className="tours-title">Hand picked tours <br /> for your</h2>
          <p className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.
          </p>
        </div>

        <TourCard
          tour={tours[0]}
          onFavoriteChange={handleFavoriteChange}
          isFavorite={likedItems.some((item) => item.id === tours[0].id)}
        />
      </div>

      <div className="tours-container">
        <TourCard
          tour={tours[1]}
          onFavoriteChange={handleFavoriteChange}
          isFavorite={likedItems.some((item) => item.id === tours[1].id)}
        />

        <div className="tours-intro">
          <h2 className="tours-title">Choose what suits <br /> you the most.</h2>
          <p className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.
          </p>
        </div>
      </div>
    </section>
  );
}
