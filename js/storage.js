import { generateId } from "./id.js";

function getWeddings() {
  let parsedWedding;
  let data;
  try {
    data = localStorage.getItem("weddings");
  } catch (error) {
    throw new Error("Unable to retrieve data from localStorage.", {
      cause: error,
    });
  }

  if (data === null) {
    return {};
  }
  try {
    parsedWedding = JSON.parse(data);
  } catch (error) {
    throw new Error("Error parsing JSON from localStorage: ", { cause: error });
  }

  if (
    typeof parsedWedding === "object" &&
    parsedWedding !== null &&
    !Array.isArray(parsedWedding)
  ) {
    return parsedWedding;
  } else {
    throw new Error("Parsed data is not an object.");
  }
}

function getWeddingById(planningId) {
  let parsedWedding = getWeddings();

  if (Object.hasOwn(parsedWedding, planningId)) {
    return parsedWedding[planningId];
  } else {
    return null;
  }
}

function isDuplicateWedding(partnerOne, partnerTwo, weddingDate) {
  const weddings = getWeddings();

  for (const wedding of Object.values(weddings)) {
    if (wedding.weddingDate === weddingDate) {
      if (
        (wedding.couple.partnerOne.toLowerCase() ===
          partnerOne.toLowerCase().trim() &&
          wedding.couple.partnerTwo.toLowerCase() ===
            partnerTwo.toLowerCase().trim()) ||
        (wedding.couple.partnerOne.toLowerCase() ===
          partnerTwo.toLowerCase().trim() &&
          wedding.couple.partnerTwo.toLowerCase() ===
            partnerOne.toLowerCase().trim())
      ) {
        return true;
      }
    }
  }
  return false;
}

function createWedding(
  partnerOne,
  partnerTwo,
  weddingDate,
  initialSettings = {},
) {
  const weddings = getWeddings();
  const partnerOneEdited = (partnerOne) => {
    return (
      partnerOne.charAt(0).toUpperCase() + partnerOne.slice(1).toLowerCase()
    );
  };
  const partnerTwoEdited = (partnerTwo) => {
    return (
      partnerTwo.charAt(0).toUpperCase() + partnerTwo.slice(1).toLowerCase()
    );
  };

  const isDuplicate = isDuplicateWedding(partnerOne, partnerTwo, weddingDate);

  if (isDuplicate) {
    throw new Error("Duplicate wedding entry.");
  }

  const planningId = generateId("WP", weddings);

  let wedding = {
    id: planningId,

    couple: {
      partnerOne: partnerOneEdited(partnerOne).trim(),
      partnerTwo: partnerTwoEdited(partnerTwo).trim(),
    },

    weddingDate: weddingDate,

    tasks: [],
    guests: [],
    wishlist: [],
    expenses: [],
    events: [],
    settings: {
      currency: initialSettings.currency || "USD",
      dateFormat: initialSettings.dateFormat || "MM/DD/YYYY",
    },
  };

  weddings[planningId] = wedding;
  try {
    localStorage.setItem("weddings", JSON.stringify(weddings));
  } catch (error) {
    throw new Error("Unable to save data to localStorage.", { cause: error });
  }

  return planningId;
}

function updateWedding(wedding) {
  if (
    !wedding ||
    typeof wedding !== "object" ||
    Array.isArray(wedding) ||
    typeof wedding.id !== "string" ||
    !wedding.id.trim()
  ) {
    throw new Error("Invalid wedding data.");
  }

  const weddings = getWeddings();

  if (!Object.hasOwn(weddings, wedding.id)) {
    throw new Error("Wedding plan not found.");
  }

  weddings[wedding.id] = wedding;

  try {
    localStorage.setItem("weddings", JSON.stringify(weddings));
  } catch (error) {
    throw new Error("Unable to update wedding data in localStorage.", {
      cause: error,
    });
  }

  return true;
}

export { getWeddings, getWeddingById, createWedding, updateWedding };
