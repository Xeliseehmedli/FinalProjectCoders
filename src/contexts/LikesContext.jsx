
import { createContext, useContext, useState } from "react";

export const LikesContext = createContext();

export const LikesProvider = ({ children }) => {
  const [likedItems, setLikedItems] = useState([]);
  const [like, setLike] = useState([]);

  const addLikedItem = (item) => {
    const isItemExist = likedItems.some((i) => i.id === item.id);
    if (isItemExist) {
      removeLikedItem(item.id);
    } else {
      setLikedItems((prev) => [...prev, item]);
    }
  };

  const removeLikedItem = (id) => {
    setLikedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearLikedItems = () => {
    setLikedItems([]);
  };


  const addLike = (item) => {
    const isItemExist = like.some((i) => i.id === item.id);
    if (isItemExist) {
      removeLike(item.id);
    } else {
      setLike((prev) => [...prev, item]);
    }
  };

  const removeLike = (id) => {
    setLike((prev) => prev.filter((item) => item.id !== id));
  };

  const clearLikes = () => {
    setLike([]);
  };

  return (
    <LikesContext.Provider
      value={{
        likedItems,
        setLikedItems,
        clearLikedItems,
        removeLikedItem,
        addLikedItem,
        like,
        setLike,
        addLike,
        removeLike,
        clearLikes,
      }}
    >
      {children}
    </LikesContext.Provider>
  );
};
