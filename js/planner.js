import {
  logIn,
  logOut,
  isUserLoggedIn,
  getCurrentWedding,
  compareStates,
} from "./state.js";

import { getDashboardData } from "./modules/dashboard.js";

const logoutButton = document.getElementById("logout-btn");

logoutButton.addEventListener("click", () => {
  logOut();
  sessionStorage.removeItem("planningId");
  window.location.replace("../index.html");
});

const planningId = sessionStorage.getItem("planningId");

if (!planningId) {
  window.location.replace("../index.html");
} else {
  const loginResult = logIn(planningId);

  if (!loginResult.success) {
    sessionStorage.removeItem("planningId");
    window.location.replace("../index.html");
  } else {
    const dashboardData = getDashboardData();

    if (!dashboardData) {
      console.error("Unable to retrieve dashboard data.");
    } else {
      const overviewData = getOverviewData(dashboardData);

      renderDashboard(overviewData, dashboardData.settings);
    }
  }
}

function formatDate(dateString, dateFormat) {
  const [year, month, day] = dateString.split("-");

  return dateFormat
    .replace("DD", day)
    .replace("MM", month)
    .replace("YYYY", year);
}

function getWeddingOverview(dashboardData) {
  const { couple, weddingDate } = dashboardData.wedding;

  const coupleName = `${couple.partnerOne} & ${couple.partnerTwo}`;

  const [year, month, day] = weddingDate.split("-").map(Number);

  const weddingDay = Date.UTC(year, month - 1, day);

  const today = new Date();
  const currentDay = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const daysRemaining = Math.round(
    (weddingDay - currentDay) / (1000 * 60 * 60 * 24),
  );

  return {
    coupleName,
    weddingDate,
    daysRemaining,
  };
}

function getTasksSummary(dashboardData) {
  const tasks = dashboardData.tasks;

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    pending,
    progress,
  };
}

function getGuestsSummary(dashboardData) {
  const guests = dashboardData.guests;

  const total = guests.length;
  const confirmed = guests.filter((guest) => guest.confirmed).length;
  const pending = total - confirmed;

  const confirmationRate =
    total > 0 ? Math.round((confirmed / total) * 100) : 0;

  return {
    total,
    confirmed,
    pending,
    confirmationRate,
  };
}

function getWishlistSummary(dashboardData) {
  const wishlist = dashboardData.wishlist;

  const total = wishlist.length;
  const purchased = wishlist.filter((item) => item.purchased).length;
  const pending = total - purchased;

  const purchaseRate = total > 0 ? Math.round((purchased / total) * 100) : 0;

  return {
    total,
    purchased,
    pending,
    purchaseRate,
  };
}

function getUpcomingEvents(dashboardData) {
  const today = new Date();

  const currentDay = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  return dashboardData.events
    .filter((event) => {
      const [year, month, day] = event.date.split("-").map(Number);
      const eventDay = Date.UTC(year, month - 1, day);

      return eventDay >= currentDay;
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
}

function getOverviewData(dashboardData) {
  return {
    wedding: getWeddingOverview(dashboardData),
    tasks: getTasksSummary(dashboardData),
    guests: getGuestsSummary(dashboardData),
    budget: dashboardData.budgetSummary,
    wishlist: getWishlistSummary(dashboardData),
    upcomingEvents: getUpcomingEvents(dashboardData),
  };
}

function renderWeddingOverview(weddingData, settings) {
  const coupleName = weddingData.coupleName;

  document.getElementById("couple-name").textContent = coupleName;
  document.getElementById("wedding-title").textContent =
    `${coupleName}'s Wedding`;

  const formattedDate = formatDate(
    weddingData.weddingDate,
    settings.dateFormat,
  );

  document.getElementById("wedding-date").textContent = formattedDate;

  const countdown = document.getElementById("wedding-countdown");

  if (weddingData.daysRemaining > 0) {
    countdown.textContent = `${weddingData.daysRemaining} days remaining`;
  } else if (weddingData.daysRemaining === 0) {
    countdown.textContent = "Today is the big day!";
  } else {
    countdown.textContent = "Your wedding day has passed.";
  }
}

function renderTasksSummary(tasksData) {
  document.getElementById("tasks-progress").textContent =
    `${tasksData.progress}% completed`;

  document.getElementById("tasks-completed").textContent =
    `${tasksData.completed} completed`;

  document.getElementById("tasks-pending").textContent =
    `${tasksData.pending} pending`;
}

function renderGuestsSummary(guestsData) {
  document.getElementById("guests-total").textContent =
    `${guestsData.total} guests`;

  document.getElementById("guests-confirmed").textContent =
    `${guestsData.confirmed} confirmed`;

  document.getElementById("guests-pending").textContent =
    `${guestsData.pending} pending`;
}

function renderBudgetSummary(budgetData, settings) {
  const currencyFormatter = new Intl.NumberFormat(navigator.language, {
    style: "currency",
    currency: settings.currency,
  });

  document.getElementById("budget-estimated").textContent =
    `Estimated: ${currencyFormatter.format(budgetData.estimatedTotal)}`;

  document.getElementById("budget-actual").textContent =
    `Actual: ${currencyFormatter.format(budgetData.actualTotal)}`;

  document.getElementById("budget-usage").textContent =
    `Budget usage: ${Math.round(budgetData.budgetUsage)}%`;

  document.getElementById("budget-paid").textContent =
    `Paid: ${currencyFormatter.format(budgetData.paidTotal)}`;

  document.getElementById("budget-pending").textContent =
    `Pending: ${currencyFormatter.format(budgetData.pendingTotal)}`;

  document.getElementById("budget-remaining").textContent =
    `Remaining: ${currencyFormatter.format(budgetData.remainingBudget)}`;
}

function renderWishlistSummary(wishlistData) {
  document.getElementById("wishlist-total").textContent =
    `${wishlistData.total} items`;

  document.getElementById("wishlist-purchased").textContent =
    `${wishlistData.purchased} purchased`;

  document.getElementById("wishlist-pending").textContent =
    `${wishlistData.pending} pending`;
}

function renderUpcomingEvents(events, settings) {
  const eventsContainer = document.getElementById("events-container");

  eventsContainer.replaceChildren();

  if (events.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No upcoming events.";
    eventsContainer.append(message);
    return;
  }

  events.forEach((event) => {
    const eventElement = document.createElement("article");

    const title = document.createElement("h3");
    title.textContent = event.title;

    const date = document.createElement("p");
    date.textContent = formatDate(event.date, settings.dateFormat);

    const time = document.createElement("p");
    time.textContent = event.time || "";

    const location = document.createElement("p");
    location.textContent = event.location || "";

    eventElement.append(title, date, time, location);
    eventsContainer.append(eventElement);
  });
}

function renderDashboard(overviewData, settings) {
  renderWeddingOverview(overviewData.wedding, settings);
  renderTasksSummary(overviewData.tasks);
  renderGuestsSummary(overviewData.guests);
  renderBudgetSummary(overviewData.budget, settings);
  renderWishlistSummary(overviewData.wishlist);
  renderUpcomingEvents(overviewData.upcomingEvents, settings);
}
