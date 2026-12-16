import {
  getCurrentWedding,
  updateWeddingState,
  saveWeddingState,
} from "../state.js";

function getExpenses() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  return wedding.expenses;
}

function getBudgetSummary() {
  const expenses = getExpenses();

  if (!expenses) {
    return null;
  }

  const summary = expenses.reduce(
    (totals, expense) => {
      const estimatedCost = Number(expense.estimatedCost) || 0;
      const actualCost = Number(expense.actualCost) || 0;

      totals.estimatedTotal += estimatedCost;
      totals.actualTotal += actualCost;

      if (expense.paid) {
        totals.paidTotal += actualCost;
      } else {
        totals.pendingTotal += actualCost;
      }

      return totals;
    },
    {
      estimatedTotal: 0,
      actualTotal: 0,
      paidTotal: 0,
      pendingTotal: 0,
    },
  );

  summary.remainingBudget = summary.estimatedTotal - summary.actualTotal;

  summary.budgetUsage =
    summary.estimatedTotal > 0
      ? (summary.actualTotal / summary.estimatedTotal) * 100
      : 0;

  return summary;
}

function createExpense(expenseData) {
  const newExpense = {
    ...expenseData,
    estimatedCost: Number(expenseData.estimatedCost) || 0,
    actualCost: Number(expenseData.actualCost) || 0,
    paid: false,
  };

  try {
    const isCreated = updateWeddingState("expenses", "create", newExpense);

    if (!isCreated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to create expense:", error);
    return false;
  }
}

function updateExpense(expenseData) {
  const updatedExpense = {
    ...expenseData,
    estimatedCost: Number(expenseData.estimatedCost) || 0,
    actualCost: Number(expenseData.actualCost) || 0,
  };

  try {
    const isUpdated = updateWeddingState("expenses", "update", updatedExpense);

    if (!isUpdated) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to update expense:", error);
    return false;
  }
}

function deleteExpense(expenseId) {
  try {
    const isDeleted = updateWeddingState("expenses", "delete", expenseId);

    if (!isDeleted) {
      return false;
    }

    return saveWeddingState();
  } catch (error) {
    console.error("Unable to delete expense:", error);
    return false;
  }
}

export {
  getExpenses,
  getBudgetSummary,
  createExpense,
  updateExpense,
  deleteExpense,
};
