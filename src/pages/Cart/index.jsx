import { useContext } from "react";
import { useNavigate } from "react-router-dom"; // ✅ yönləndirmə üçün
import "./index.scss";
import { LikesContext } from "../../contexts/LikesContext";

export default function Cart({ isOpen, onClose }) {
  const {
    likedItems,
    clearLikedItems,
    removeLikedItem,
    like,
    removeLike,
    clearLikes,
  } = useContext(LikesContext);

  const navigate = useNavigate();

  const allItems = [
    ...likedItems.map((item) => ({ ...item, source: "likedItems" })),
    ...like.map((item) => ({ ...item, source: "like" })),
  ];

  const totalPrice = allItems.reduce((sum, item) => sum + (item.price || 0), 0);

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-content" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>Your Favorite Tours</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="cart-body">
          {allItems.length === 0 ? (
            <p className="empty-cart">No favorites yet</p>
          ) : (
            <div className="cart-items">
              {allItems.map((item) => (
                <div key={`${item.source}-${item.id}`} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="item-image"
                  />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p>{item.location}</p>
                    <span className="item-price">${item.price}</span>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() =>
                      item.source === "likedItems"
                        ? removeLikedItem(item.id)
                        : removeLike(item.id)
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {allItems.length > 0 && (
          <div className="cart-footer">
            <div className="total-price">
              <strong>Total: ${totalPrice}</strong>
            </div>
            <div className="cart-actions">
              <button
                className="book-btn"
                onClick={() => navigate("/book-all")}
              >
                Book All
              </button>
              <button
                className="clear-btn"
                onClick={() => {
                  clearLikedItems();
                  clearLikes();
                }}
              >
                Clear All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
