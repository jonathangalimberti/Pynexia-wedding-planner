import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getEvents() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.events;
}

function createEvent(eventData) {
  try {
    const isCreated = updateWeddingState("events", "create", eventData);

    if (!isCreated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to create event:", error);
    return false;
  }
}

function updateEvent(eventData) {
  try {
    const isUpdated = updateWeddingState("events", "update", eventData);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update event:", error);
    return false;
  }
}

function deleteEvent(eventId) {
  try {
    const isDeleted = updateWeddingState("events", "delete", eventId);

    if (!isDeleted) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to delete event:", error);
    return false;
  }
}

export { getEvents, createEvent, updateEvent, deleteEvent };
