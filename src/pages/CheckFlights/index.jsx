import { useContext } from "react";
import CheckCard from "../CheckCard";
import Cart from "../Cart";
import banthai1 from "../../assets/banthai1.png";
import banthai2 from "../../assets/banthai2.png";
import { LikesContext } from "../../contexts/LikesContext";
// import CheckFlightsContuine from "../Blog";

const tours = [
  {
    id: "1",
    name: "Ban Thai",
    location: "Silom Soi 4, Bangkok",
    price: 300,
    image: banthai1,
  },
  {
    id: "2",
    name: "Ban Thai",
    location: "Silom Soi 4, Bangkok",
    price: 300,
    image: banthai2,
  },
];

export default function ToursSection() {
  const { like, setLike } = useContext(LikesContext);

  const handleFavoriteChange = (tourId) => {
    const tour = tours.find((t) => t.id === tourId);
    if (!tour) return;

    setLike((prev) =>
      prev.some((item) => item.id === tourId)
        ? prev.filter((item) => item.id !== tourId)
        : [...prev, tour]
    );
  };

  return (
    <section id="check-flights" className="tours-section">
      <Cart />

      <div className="tours-wrapper">
        <div className="tours-intro">
          <h2 className="tours-title">
            Hand picked tours <br />
            for your
          </h2>
          <p className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam{" "}
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam{" "}
            erat, sed diam voluptua. At vero eos et.
          </p>
        </div>

        <CheckCard
          tour={tours[0]}
          onFavoriteChange={handleFavoriteChange}
          isFavorite={like.some((item) => item.id === tours[0].id)}
        />
      </div>

      <div className="tours-container">
        <CheckCard
          tour={tours[1]}
          onFavoriteChange={handleFavoriteChange}
          isFavorite={like.some((item) => item.id === tours[1].id)}
        />

        <div className="tours-intro">
          <h2 className="tours-title">
            Choose what suits <br />
            you the most.
          </h2>
          <p className="tours-description">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam{" "}
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam{" "}
            erat, sed diam voluptua. At vero eos et.
          </p>
          <div className="hotel-description-action">
            <button className="hotel-learn-btn">Learn more</button>
          </div>
        </div>
      </div>
      {/* <CheckFlightsContuine /> */}
    </section>
  );
}
