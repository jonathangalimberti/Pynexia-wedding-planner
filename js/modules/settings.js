import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getSettings() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.settings;
}

function updateSettings(settingsData) {
  if (
    !settingsData ||
    typeof settingsData !== "object" ||
    Array.isArray(settingsData)
  ) {
    return false;
  }

  const currentSettings = getSettings();

  if (!currentSettings) {
    return false;
  }

  const updatedSettings = {
    ...currentSettings,
    ...settingsData,
  };

  try {
    const isUpdated = updateWeddingState("settings", "update", updatedSettings);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update settings:", error);
    return false;
  }
}

export { getSettings, updateSettings };
