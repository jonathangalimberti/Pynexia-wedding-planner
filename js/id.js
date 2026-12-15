const idPrefixes = {
  WP: "weddings",
  TASK: "tasks",
  GST: "guests",
  EXP: "expenses",
  WISH: "wishlist",
  EVENT: "events",
};

function isIdAvailable(id, prefix, data) {
  if (prefix === "WP") {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Invalid weddings data.");
    }

    return !Object.hasOwn(data, id);
  }

  if (!data || typeof data !== "object") {
    throw new Error("Wedding state is not initialized.");
  }

  const collectionName = idPrefixes[prefix];
  const collection = data[collectionName];

  if (!Array.isArray(collection)) {
    throw new Error(`Invalid collection: ${collectionName}.`);
  }

  return !collection.some((record) => record.id === id);
}

function generateId(prefix, data) {
  if (!Object.hasOwn(idPrefixes, prefix)) {
    throw new Error(`Invalid ID prefix: ${prefix}`);
  }

  let attempts = 0;
  let generatedId;
  let available = false;

  do {
    const date = new Date();

    const fullYear = String(date.getFullYear());
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    const dateCode = `${fullYear}${month}${day}-${hours}${minutes}${seconds}`;

    const randomNumber = String(Math.floor(Math.random() * 99 + 1)).padStart(
      2,
      "0",
    );

    generatedId = `${prefix}-${dateCode}-${randomNumber}`;

    available = isIdAvailable(generatedId, prefix, data);
    attempts++;
  } while (!available && attempts < 100);

  if (!available) {
    throw new Error("Unable to generate a unique ID after 100 attempts.");
  }

  return generatedId;
}

export { generateId };
