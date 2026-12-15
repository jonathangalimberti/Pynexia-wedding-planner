import { getWeddingById, updateWedding } from "./storage.js";
import { generateId } from "./id.js";

let weddingState = null;
let originalState = null;

const collectionPrefixes = {
  tasks: "TASK",
  guests: "GST",
  wishlist: "WISH",
  expenses: "EXP",
  events: "EVENT",
};


function logIn(id) {
  if (!id) {
    return console.error("Please enter a Planning ID.");
  }

  if (!getWeddingDetails(id)) {
    // Show options to correct the ID or create a wedding plan.
    return console.error("Wrong ID.");
  }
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
  }

  if (!Array.isArray(weddingState[propertyName])) {
    return false;
  } else if (action === "create") {
    const prefix = collectionPrefixes[propertyName];
    const id = generateId(prefix, weddingState);
    const newRecord = {
      ...data,
      id: id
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
  if (!weddingState) {
    console.error("Wedding state is not initialized.");
    return false;
  }

  updateWedding(weddingState);

  originalState = structuredClone(weddingState);

  return true;
}

export {
  logIn,
  getWeddingDetails,
  updateWeddingState,
  compareStates,
  saveWeddingState,
};
