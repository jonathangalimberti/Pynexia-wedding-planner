import { getWeddingById } from "./storage.js";
import { generateId } from "./id.js";

let weddingState = null;
let originalState = null;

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

function updateWeddingState(collectionName, action, data) {
  if (!weddingState) {
    console.error("Wedding state is not initialized.");
    return false;
  } else if (!Object.hasOwn(weddingState, collectionName)) {
    console.error(
      `Collection ${collectionName} does not exist in weddingState.`,
    );
    return false;
  } else if (collectionName === "couple" && action === "update") {
    weddingState.couple = data;
    return true;
  } else if (collectionName === "weddingDate" && action === "update") {
    weddingState.weddingDate = data;
    return true;
  }

  if (!Array.isArray(weddingState[collectionName])) {
    return false;
  } else if (action === "create") {
    weddingState[collectionName].push(data);
    return true;
  } else if (action === "update") {
    const index = weddingState[collectionName].findIndex(
      (item) => item.id === data.id,
    );
    if (index === -1) {
      return false;
    } else if (index !== -1) {
      weddingState[collectionName][index] = data;
      return true;
    }
  } else if (action === "delete") {
    const index = weddingState[collectionName].findIndex(
      (item) => item.id === data,
    );
    if (index === -1) {
      return false;
    } else if (index !== -1) {
      weddingState[collectionName].splice(index, 1);
      return true;
    }
  } else {
    return false;
  }
}

function testGenerateId(prefix) {
  return generateId(prefix, weddingState);
}

export { logIn, getWeddingDetails, testGenerateId, updateWeddingState, compareStates };
