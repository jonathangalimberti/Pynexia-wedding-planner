import { getCurrentWedding } from "../state.js";

import { getTasks } from "./tasks.js";
import { getGuests } from "./guests.js";
import { getWishlist } from "./wishlist.js";
import { getExpenses, getBudgetSummary } from "./budget.js";
import { getEvents } from "./calendar.js";
import { getSettings } from "./settings.js";

function getDashboardData() {
  const wedding = getCurrentWedding();

  if (!wedding) {
    return null;
  }

  const dashboardData = {
    wedding: {
      id: wedding.id,
      couple: wedding.couple,
      weddingDate: wedding.weddingDate,
    },
    tasks: getTasks(),
    guests: getGuests(),
    wishlist: getWishlist(),
    expenses: getExpenses(),
    budgetSummary: getBudgetSummary(),
    events: getEvents(),
    settings: getSettings(),
  };

  return dashboardData;
}

export { getDashboardData };
