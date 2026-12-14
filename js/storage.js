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

function isPlanningIdAvailable(planningId) {
  let parsedWedding = getWeddings();

  if (Object.hasOwn(parsedWedding, planningId)) {
    return false;
  } else {
    return true;
  }
}

function generatePlanningId() {
  let attempts = 0;
  let weddingCode;

  do {
    const date = new Date();

    let fullYear = String(date.getFullYear());
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");
    let hours = String(date.getHours()).padStart(2, "0");
    let minutes = String(date.getMinutes()).padStart(2, "0");
    let seconds = String(date.getSeconds()).padStart(2, "0");

    let dateCode = `${fullYear}${month}${day}-${hours}${minutes}${seconds}`;

    let randomNumber = String(Math.floor(Math.random() * 99 + 1)).padStart(
      2,
      "0",
    );
    weddingCode = `WP-${dateCode}-${randomNumber}`;
    attempts++;
  } while (!isPlanningIdAvailable(weddingCode) && attempts < 100);

  if (!isPlanningIdAvailable(weddingCode)) {
    throw new Error(
      "Unable to generate a unique Planning ID after 100 attempts.",
    );
  }

  return weddingCode;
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

function createWedding(partnerOne, partnerTwo, weddingDate) {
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

  const planningId = generatePlanningId();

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

    settings: {},
  };

  weddings[planningId] = wedding;
  try {
    localStorage.setItem("weddings", JSON.stringify(weddings));
  } catch (error) {
    throw new Error("Unable to save data to localStorage.", { cause: error });
  }
  
  return planningId;

}

export {
  getWeddings,
  getWeddingById,
  isPlanningIdAvailable,
  generatePlanningId,
  createWedding,
};
