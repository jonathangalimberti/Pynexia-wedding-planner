import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getWishlist() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.wishlist;
}

function createWishlistItem(itemData) {
  const newItem = {
    ...itemData,
    purchased: false,
  };

  try {
    const isCreated = updateWeddingState("wishlist", "create", newItem);

    if (!isCreated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to create wishlist item:", error);
    return false;
  }
}

function updateWishlistItem(itemData) {
  try {
    const isUpdated = updateWeddingState("wishlist", "update", itemData);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update wishlist item:", error);
    return false;
  }
}

function deleteWishlistItem(itemId) {
  try {
    const isDeleted = updateWeddingState("wishlist", "delete", itemId);

    if (!isDeleted) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to delete wishlist item:", error);
    return false;
  }
}

export {
  getWishlist,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
};
