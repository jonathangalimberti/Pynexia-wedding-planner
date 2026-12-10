

function getWeddings(){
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

function generatePlanningId(){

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

let randomNumber = String(Math.floor(Math.random() * 99 + 1)).padStart(2, "0");
weddingCode = `WP-${dateCode}-${randomNumber}`;
attempts++;
} while ( !isPlanningIdAvailable(weddingCode) && attempts < 100);

if (!isPlanningIdAvailable(weddingCode)) {
  throw new Error("Unable to generate a unique Planning ID after 100 attempts.");
}

return weddingCode;
}
;

export {
  getWeddings,
  getWeddingById,
  isPlanningIdAvailable,
  generatePlanningId
};
