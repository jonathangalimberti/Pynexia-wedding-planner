import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getTasks() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.tasks;
}

function createTask(taskData) {
  const newTask = {
    ...taskData,
    completed: false,
  };
  try {
    const isCreated = updateWeddingState("tasks", "create", newTask);

    if (!isCreated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to create task:", error);
    return false;
  }
}

function updateTask(taskData) {
  try {
    const isUpdated = updateWeddingState("tasks", "update", taskData);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update task:", error);
    return false;
  }
}

function deleteTask(taskId) {
  try {
    const isDeleted = updateWeddingState("tasks", "delete", taskId);

    if (!isDeleted) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to delete task:", error);
    return false;
  }
}

export { getTasks, createTask, updateTask, deleteTask };
