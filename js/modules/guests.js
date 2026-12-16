import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getGuests() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.guests;
}

function createGuest(guestData) {
  const newGuest = {
    ...guestData,
    confirmed: false,
  };

  try {
    const isCreated = updateWeddingState("guests", "create", newGuest);

    if (!isCreated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to create guest:", error);
    return false;
  }
}

function updateGuest(guestData) {
  try {
    const isUpdated = updateWeddingState("guests", "update", guestData);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update guest:", error);
    return false;
  }
}

function deleteGuest(guestId) {
  try {
    const isDeleted = updateWeddingState("guests", "delete", guestId);

    if (!isDeleted) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to delete guest:", error);
    return false;
  }
}

export { getGuests, createGuest, updateGuest, deleteGuest };
