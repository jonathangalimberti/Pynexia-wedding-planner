import { getWeddingById, updateWedding } from "./storage.js";
import { generateId } from "./id.js";

let weddingState = null;
let originalState = null;
let isLoggedIn = false;

const collectionPrefixes = {
  tasks: "TASK",
  guests: "GST",
  wishlist: "WISH",
  expenses: "EXP",
  events: "EVENT",
};

function logIn(id) {
  weddingState = null;
  originalState = null;
  isLoggedIn = false;

  if (typeof id !== "string") {
    return {
      success: false,
      code: "INVALID_ID",
      message: "Planning ID must be a string.",
    };
  }

  const planningId = id.trim();

  if (!planningId) {
    return {
      success: false,
      code: "EMPTY_ID",
      message: "Please enter a Planning ID.",
    };
  }

  try {
    const isInitialized = getWeddingDetails(planningId);

    if (!isInitialized) {
      return {
        success: false,
        code: "PLAN_NOT_FOUND",
        message: "No wedding plan was found with the provided Planning ID.",
        planningId,
      };
    }
    isLoggedIn = true;
    return {
      success: true,
      code: "LOGIN_SUCCESS",
      message: "Login successful.",
      planningId,
    };
  } catch (error) {
    return {
      success: false,
      code: "STORAGE_ERROR",
      message: "Unable to retrieve wedding plan data.",
      planningId,
      error,
    };
  }
}

function logOut() {
  isLoggedIn = false;
  weddingState = null;
  originalState = null;

  return true;
}

function isUserLoggedIn() {
  return isLoggedIn;
}

function getCurrentWedding() {
  if (!isLoggedIn || !weddingState) {
    return null;
  }

  return structuredClone(weddingState);
}

function getWeddingDetails(planningId) {
  weddingState = getWeddingById(planningId);

  if (weddingState === null) {
    originalState = null;
    return false;
  }

  originalState = structuredClone(weddingState);

  console.log("Wedding details retrieved:", weddingState);
  console.log("Original state initialized:", originalState);
  return true;
}

function compareStates(collectionName) {
  if (!weddingState || !originalState) {
    return false;
  }

  if (
    !Object.hasOwn(weddingState, collectionName) ||
    !Object.hasOwn(originalState, collectionName)
  ) {
    return false;
  }
  return (
    JSON.stringify(weddingState[collectionName]) !==
    JSON.stringify(originalState[collectionName])
  );
}

function updateWeddingState(propertyName, action, data) {
  if (!isLoggedIn) {
    console.error("No active session.");
    return false;
  }
  if (!weddingState) {
    console.error("Wedding state is not initialized.");
    return false;
  } else if (!Object.hasOwn(weddingState, propertyName)) {
    console.error(`Collection ${propertyName} does not exist in weddingState.`);
    return false;
  } else if (propertyName === "couple" && action === "update") {
    weddingState.couple = data;
    return true;
  } else if (propertyName === "weddingDate" && action === "update") {
    weddingState.weddingDate = data;
    return true;
  } else if (propertyName === "settings" && action === "update") {
    weddingState.settings = data;
    return true;
  }

  if (!Array.isArray(weddingState[propertyName])) {
    return false;
  } else if (action === "create") {
    const prefix = collectionPrefixes[propertyName];
    const id = generateId(prefix, weddingState);
    const newRecord = {
      ...data,
      id: id,
    };

    weddingState[propertyName].push(newRecord);
    return true;
  } else if (action === "update") {
    const index = weddingState[propertyName].findIndex(
      (item) => item.id === data.id,
    );
    if (index !== -1) {
      weddingState[propertyName][index] = data;
      return true;
    }
    return false;
  } else if (action === "delete") {
    const index = weddingState[propertyName].findIndex(
      (item) => item.id === data,
    );
    if (index !== -1) {
      weddingState[propertyName].splice(index, 1);
      return true;
    }
    return false;
  } else {
    return false;
  }
}

function saveWeddingState() {
  if (!isLoggedIn) {
    console.error("No active session.");
    return false;
  }
  if (!weddingState) {
    console.error("Wedding state is not initialized.");
    return false;
  }
  try {
    updateWedding(weddingState);

    originalState = structuredClone(weddingState);

    return true;
  } catch (error) {
    weddingState = structuredClone(originalState);
    throw error;
  }
}

export {
  logIn,
  logOut,
  isUserLoggedIn,
  getCurrentWedding,
  getWeddingDetails,
  updateWeddingState,
  compareStates,
  saveWeddingState,
};
