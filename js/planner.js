import {
  logIn,
  logOut,
  isUserLoggedIn,
  getCurrentWedding,
  compareStates,
} from "./state.js";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./modules/tasks.js";

import {
  getGuests,
  createGuest,
  updateGuest,
  deleteGuest,
} from "./modules/guests.js";

import {
  getWishlist,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
} from "./modules/wishlist.js";

import {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./modules/budget.js";

import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from "./modules/calendar.js";

import { getSettings, updateSettings } from "./modules/settings.js";

import { getDashboardData } from "./modules/dashboard.js";

const planningIdElement = document.getElementById("planning-id");

const settingsForm = document.getElementById("settings-form");
const currencySetting = document.getElementById("currency-setting");
const dateFormatSetting = document.getElementById("date-format-setting");

const calendarContainer = document.getElementById("calendar-container");

const createEventForm = document.getElementById("create-event-form");
const createEventModalElement = document.getElementById("create-event-modal");

const editEventForm = document.getElementById("edit-event-form");
const editEventModalElement = document.getElementById("edit-event-modal");

const expensesContainer = document.getElementById("expenses-container");

const createExpenseForm = document.getElementById("create-expense-form");
const createExpenseModalElement = document.getElementById(
  "create-expense-modal",
);

const editExpenseForm = document.getElementById("edit-expense-form");
const editExpenseModalElement = document.getElementById("edit-expense-modal");

const wishlistContainer = document.getElementById("wishlist-container");
const editWishlistItemModalElement = document.getElementById(
  "edit-wishlist-item-modal",
);

const createWishlistItemForm = document.getElementById(
  "create-wishlist-item-form",
);

const editWishlistItemForm = document.getElementById("edit-wishlist-item-form");

const guestsContainer = document.getElementById("guests-container");
const createGuestForm = document.getElementById("create-guest-form");
const createGuestModalElement = document.getElementById("create-guest-modal");

const editGuestModalElement = document.getElementById("edit-guest-modal");
const editGuestForm = document.getElementById("edit-guest-form");

const tasksContainer = document.getElementById("tasks-container");
const createTaskForm = document.getElementById("create-task-form");
const createTaskModalElement = document.getElementById("create-task-modal");

const editTaskModalElement = document.getElementById("edit-task-modal");
const editTaskForm = document.getElementById("edit-task-form");

const logoutButton = document.getElementById("logout-btn");

const sidebar = document.getElementById("planner-sidebar");
const navigationButtons = document.querySelectorAll("[data-view]");
const plannerViews = document.querySelectorAll(".planner-view");
const closeSidebarButton = document.getElementById("close-sidebar-btn");

navigationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedView = button.dataset.view;

    plannerViews.forEach((view) => {
      view.classList.toggle("active-view", view.id === `${selectedView}-view`);
    });

    navigationButtons.forEach((navButton) => {
      navButton.classList.toggle("active", navButton === button);
    });

    closeSidebar();
  });
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const settingsData = {
    currency: currencySetting.value,
    dateFormat: dateFormatSetting.value,
  };

  const isUpdated = updateSettings(settingsData);

  if (!isUpdated) {
    return;
  }

  const settings = getSettings();
  const dashboardData = getDashboardData();

  if (!dashboardData) {
    return;
  }

  // Update date-dependent sections
  renderWeddingOverview(getWeddingOverview(dashboardData), settings);
  renderTasks(dashboardData.tasks, settings);

  // Update currency-dependent sections
  refreshExpenses();
  refreshWishlist(settings);

  // Update calendar and upcoming events
  refreshCalendar();
});

// Create event
createEventForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createEventForm);

  const eventData = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    date: formData.get("date"),
    time: formData.get("time"),
    location: formData.get("location").trim(),
  };

  const isCreated = createEvent(eventData);

  if (!isCreated) {
    return;
  }

  refreshCalendar();
  createEventForm.reset();

  bootstrap.Modal.getInstance(createEventModalElement).hide();
});

// Edit event
editEventForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(editEventForm);

  const eventData = {
    id: formData.get("id"),
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    date: formData.get("date"),
    time: formData.get("time"),
    location: formData.get("location").trim(),
  };

  const isUpdated = updateEvent(eventData);

  if (!isUpdated) {
    return;
  }

  refreshCalendar();

  bootstrap.Modal.getInstance(editEventModalElement).hide();
});

// Delete or edit event
calendarContainer.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-event-btn");

  if (deleteButton) {
    const eventId = deleteButton.dataset.eventId;
    const isDeleted = deleteEvent(eventId);

    if (!isDeleted) {
      return;
    }

    refreshCalendar();
    return;
  }

  const editButton = event.target.closest(".edit-event-btn");

  if (!editButton) {
    return;
  }

  const eventId = editButton.dataset.eventId;
  const currentEvent = getEvents().find((event) => event.id === eventId);

  if (!currentEvent) {
    return;
  }

  document.getElementById("edit-event-id").value = currentEvent.id;
  document.getElementById("edit-event-title").value = currentEvent.title;
  document.getElementById("edit-event-description").value =
    currentEvent.description || "";
  document.getElementById("edit-event-date").value = currentEvent.date;
  document.getElementById("edit-event-time").value = currentEvent.time || "";
  document.getElementById("edit-event-location").value =
    currentEvent.location || "";

  bootstrap.Modal.getOrCreateInstance(editEventModalElement).show();
});

// Create expense
createExpenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createExpenseForm);

  const expenseData = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    category: formData.get("category").trim(),
    estimatedCost: formData.get("estimatedCost"),
    actualCost: formData.get("actualCost"),
  };

  const isCreated = createExpense(expenseData);

  if (!isCreated) {
    return;
  }

  refreshExpenses();
  createExpenseForm.reset();

  bootstrap.Modal.getInstance(createExpenseModalElement).hide();
});

// Edit expense
editExpenseForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(editExpenseForm);
  const expenseId = formData.get("id");

  const currentExpense = getExpenses().find(
    (expense) => expense.id === expenseId,
  );

  if (!currentExpense) {
    return;
  }

  const expenseData = {
    id: expenseId,
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    category: formData.get("category").trim(),
    estimatedCost: formData.get("estimatedCost"),
    actualCost: formData.get("actualCost"),
    paid: currentExpense.paid,
  };

  const isUpdated = updateExpense(expenseData);

  if (!isUpdated) {
    return;
  }

  refreshExpenses();

  bootstrap.Modal.getInstance(editExpenseModalElement).hide();
});

// Update payment status
expensesContainer.addEventListener("change", (event) => {
  const checkbox = event.target;

  if (!checkbox.matches('input[type="checkbox"][data-expense-id]')) {
    return;
  }

  const expenseId = checkbox.dataset.expenseId;
  const currentExpense = getExpenses().find(
    (expense) => expense.id === expenseId,
  );

  if (!currentExpense) {
    return;
  }

  const expenseData = {
    ...currentExpense,
    paid: checkbox.checked,
  };

  const isUpdated = updateExpense(expenseData);

  if (!isUpdated) {
    refreshExpenses();
    return;
  }

  refreshExpenses();
});

// Delete or edit expense
expensesContainer.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-expense-btn");

  if (deleteButton) {
    const expenseId = deleteButton.dataset.expenseId;
    const isDeleted = deleteExpense(expenseId);

    if (!isDeleted) {
      return;
    }

    refreshExpenses();
    return;
  }

  const editButton = event.target.closest(".edit-expense-btn");

  if (!editButton) {
    return;
  }

  const expenseId = editButton.dataset.expenseId;
  const expense = getExpenses().find((expense) => expense.id === expenseId);

  if (!expense) {
    return;
  }

  document.getElementById("edit-expense-id").value = expense.id;
  document.getElementById("edit-expense-title").value = expense.title;
  document.getElementById("edit-expense-description").value =
    expense.description || "";
  document.getElementById("edit-expense-category").value = expense.category;
  document.getElementById("edit-expense-estimated-cost").value =
    expense.estimatedCost;
  document.getElementById("edit-expense-actual-cost").value =
    expense.actualCost;

  bootstrap.Modal.getOrCreateInstance(editExpenseModalElement).show();
});

wishlistContainer.addEventListener("change", (event) => {
  const checkbox = event.target;

  if (!checkbox.matches('input[type="checkbox"][data-id]')) {
    return;
  }

  const itemId = checkbox.dataset.id;
  const currentItem = getWishlist().find((item) => item.id === itemId);

  if (!currentItem) {
    return;
  }

  const itemData = {
    ...currentItem,
    purchased: checkbox.checked,
  };

  const isUpdated = updateWishlistItem(itemData);

  if (!isUpdated) {
    refreshWishlist();
    return;
  }

  refreshWishlist();
});

wishlistContainer.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-wishlist-item-btn");

  if (deleteButton) {
    const itemId = deleteButton.dataset.id;
    const isDeleted = deleteWishlistItem(itemId);

    if (!isDeleted) {
      return;
    }

    refreshWishlist();
    return;
  }

  const editButton = event.target.closest(".edit-wishlist-item-btn");

  if (!editButton) {
    return;
  }

  const itemId = editButton.dataset.id;
  const item = getWishlist().find((item) => item.id === itemId);

  if (!item) {
    return;
  }

  document.getElementById("edit-wishlist-item-id").value = item.id;
  document.getElementById("edit-wishlist-title").value = item.title;
  document.getElementById("edit-wishlist-description").value =
    item.description || "";
  document.getElementById("edit-wishlist-url").value = item.url || "";
  document.getElementById("edit-wishlist-image-url").value =
    item.imageUrl || "";
  document.getElementById("edit-wishlist-price").value = item.price ?? "";

  const editModal = bootstrap.Modal.getOrCreateInstance(
    editWishlistItemModalElement,
  );

  editModal.show();
});

editWishlistItemForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(editWishlistItemForm);
  const itemId = formData.get("id");

  const currentItem = getWishlist().find((item) => item.id === itemId);

  if (!currentItem) {
    return;
  }

  const itemData = {
    id: itemId,
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    url: formData.get("url").trim(),
    imageUrl: formData.get("imageUrl").trim(),
    purchased: currentItem.purchased,
  };

  const price = formData.get("price");

  if (price !== "") {
    itemData.price = Number(price);
  }

  const isUpdated = updateWishlistItem(itemData);

  if (!isUpdated) {
    return;
  }

  refreshWishlist();

  const editModal = bootstrap.Modal.getInstance(editWishlistItemModalElement);

  editModal.hide();
});

createWishlistItemForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createWishlistItemForm);

  const itemData = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    url: formData.get("url").trim(),
    imageUrl: formData.get("imageUrl").trim(),
  };

  const price = formData.get("price");

  if (price !== "") {
    itemData.price = Number(price);
  }

  const isCreated = createWishlistItem(itemData);

  if (!isCreated) {
    return;
  }

  refreshWishlist();
  createWishlistItemForm.reset();

  const modalElement = document.getElementById("create-wishlist-item-modal");

  bootstrap.Modal.getInstance(modalElement).hide();
});

// Create guest
createGuestForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createGuestForm);

  const guestData = {
    firstName: formData.get("firstName").trim(),
    lastName: formData.get("lastName").trim(),
    email: formData.get("email").trim(),
    phone: formData.get("phone").trim(),
  };

  const isCreated = createGuest(guestData);

  if (!isCreated) {
    return;
  }

  refreshGuests();

  createGuestForm.reset();

  const createModal = bootstrap.Modal.getInstance(createGuestModalElement);

  createModal.hide();
});

// Edit guest
editGuestForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const guestId = document.getElementById("edit-guest-id").value;
  const currentGuest = getGuests().find((guest) => guest.id === guestId);

  if (!currentGuest) {
    return;
  }

  const guestData = {
    id: guestId,
    firstName: document.getElementById("edit-guest-first-name").value.trim(),
    lastName: document.getElementById("edit-guest-last-name").value.trim(),
    email: document.getElementById("edit-guest-email").value.trim(),
    phone: document.getElementById("edit-guest-phone").value.trim(),
    confirmed: currentGuest.confirmed,
  };

  const isUpdated = updateGuest(guestData);

  if (!isUpdated) {
    return;
  }

  refreshGuests();

  const editModal = bootstrap.Modal.getInstance(editGuestModalElement);
  editModal.hide();
});

// Update guest confirmation
guestsContainer.addEventListener("change", (event) => {
  const checkbox = event.target;

  if (!checkbox.matches('input[type="checkbox"][data-guest-id]')) {
    return;
  }

  const guestId = checkbox.dataset.guestId;
  const currentGuest = getGuests().find((guest) => guest.id === guestId);

  if (!currentGuest) {
    return;
  }

  const guestData = {
    ...currentGuest,
    confirmed: checkbox.checked,
  };

  const isUpdated = updateGuest(guestData);

  refreshGuests();
});

// Delete or edit guest
guestsContainer.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-guest-btn");

  if (deleteButton) {
    const guestId = deleteButton.dataset.guestId;
    const isDeleted = deleteGuest(guestId);

    if (!isDeleted) {
      return;
    }

    refreshGuests();
    return;
  }

  const editButton = event.target.closest(".edit-guest-btn");

  if (!editButton) {
    return;
  }

  const guestId = editButton.dataset.guestId;
  const guest = getGuests().find((guest) => guest.id === guestId);

  if (!guest) {
    return;
  }

  document.getElementById("edit-guest-id").value = guest.id;
  document.getElementById("edit-guest-first-name").value = guest.firstName;
  document.getElementById("edit-guest-last-name").value = guest.lastName;
  document.getElementById("edit-guest-email").value = guest.email || "";
  document.getElementById("edit-guest-phone").value = guest.phone;

  const editModal = bootstrap.Modal.getOrCreateInstance(editGuestModalElement);

  editModal.show();
});

editTaskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskId = document.getElementById("edit-task-id").value;
  const currentTask = getTasks().find((task) => task.id === taskId);

  if (!currentTask) {
    return;
  }

  const taskData = {
    id: taskId,
    title: document.getElementById("edit-task-title").value.trim(),
    description: document.getElementById("edit-task-description").value.trim(),
    dueDate: document.getElementById("edit-task-due-date").value,
    completed: currentTask.completed,
  };

  const isUpdated = updateTask(taskData);

  if (!isUpdated) {
    return;
  }

  const tasks = getTasks();
  const dashboardData = getDashboardData();

  renderTasks(tasks, dashboardData.settings);

  const editModal = bootstrap.Modal.getInstance(editTaskModalElement);
  editModal.hide();
});

tasksContainer.addEventListener("change", (event) => {
  const checkbox = event.target;

  if (!checkbox.matches('input[type="checkbox"][data-task-id]')) {
    return;
  }

  const taskId = checkbox.dataset.taskId;
  const currentTask = getTasks().find((task) => task.id === taskId);

  if (!currentTask) {
    return;
  }

  const taskData = {
    ...currentTask,
    completed: checkbox.checked,
  };

  const isUpdated = updateTask(taskData);

  if (!isUpdated) {
    renderTasks(getTasks(), getDashboardData().settings);
    return;
  }

  renderTasks(getTasks(), getDashboardData().settings);
});

tasksContainer.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".delete-task-btn");

  if (deleteButton) {
    const taskId = deleteButton.dataset.taskId;
    const isDeleted = deleteTask(taskId);

    if (!isDeleted) {
      return;
    }

    renderTasks(getTasks(), getDashboardData().settings);
    return;
  }
  const editButton = event.target.closest(".edit-task-btn");

  if (!editButton) {
    return;
  }

  const taskId = editButton.dataset.taskId;
  const task = getTasks().find((task) => task.id === taskId);

  if (!task) {
    return;
  }

  document.getElementById("edit-task-id").value = task.id;
  document.getElementById("edit-task-title").value = task.title;
  document.getElementById("edit-task-description").value =
    task.description || "";
  document.getElementById("edit-task-due-date").value = task.dueDate || "";

  const editModal = bootstrap.Modal.getOrCreateInstance(editTaskModalElement);

  editModal.show();
});

createTaskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createTaskForm);

  const taskData = {
    title: formData.get("title").trim(),
    description: formData.get("description").trim(),
    dueDate: formData.get("dueDate"),
  };

  const isCreated = createTask(taskData);

  if (!isCreated) {
    return;
  }

  const tasks = getTasks();

  renderTasks(tasks, getDashboardData().settings);

  createTaskForm.reset();
  const createModal = bootstrap.Modal.getInstance(createTaskModalElement);

  createModal.hide();
});

logoutButton.addEventListener("click", () => {
  logOut();
  sessionStorage.removeItem("planningId");
  window.location.replace("../index.html");
});

closeSidebarButton.addEventListener("click", closeSidebar);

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
      renderTasks(dashboardData.tasks, dashboardData.settings);
      renderGuests(dashboardData.guests);
      refreshWishlist(getSettings());
      refreshExpenses();
      refreshCalendar();
      refreshSettings();
    }
  }
}

function closeSidebar() {
  if (window.matchMedia("(max-width: 767.98px)").matches) {
    bootstrap.Offcanvas.getOrCreateInstance(sidebar).hide();
  }
}

function refreshGuests() {
  const dashboardData = getDashboardData();

  if (!dashboardData) {
    return;
  }

  renderGuests(dashboardData.guests);
  renderGuestsSummary(getGuestsSummary(dashboardData));
}

function refreshWishlist(settings = getSettings()) {
  const wishlist = getWishlist();

  if (!wishlist) {
    return;
  }

  renderWishlist(wishlist, settings);

  const wishlistSummary = getWishlistSummary({ wishlist });
  renderWishlistSummary(wishlistSummary);
}

function refreshExpenses() {
  const dashboardData = getDashboardData();

  if (!dashboardData) {
    return;
  }

  renderExpenses(dashboardData.expenses, dashboardData.settings);
  renderBudgetSummary(dashboardData.budgetSummary, dashboardData.settings);
}

function refreshCalendar() {
  const dashboardData = getDashboardData();

  if (!dashboardData) {
    return;
  }

  renderCalendar(dashboardData.events, dashboardData.settings);

  const upcomingEvents = getUpcomingEvents(dashboardData);

  renderUpcomingEvents(upcomingEvents, dashboardData.settings);
}

function refreshSettings() {
  const settings = getSettings();

  if (!settings) {
    return;
  }

  currencySetting.value = settings.currency;
  dateFormatSetting.value = settings.dateFormat;
}

function formatDate(dateString, dateFormat) {
  const [year, month, day] = dateString.split("-");

  return dateFormat
    .replace("DD", day)
    .replace("MM", month)
    .replace("YYYY", year);
}

function getWeddingOverview(dashboardData) {
  const {id, couple, weddingDate } = dashboardData.wedding;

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
    planningId: id,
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

  const upcomingEvents = dashboardData.events.filter((event) => {
    const [year, month, day] = event.date.split("-").map(Number);
    const eventDay = Date.UTC(year, month - 1, day);

    return eventDay >= currentDay;
  });

  return sortEvents(upcomingEvents).slice(0, 3);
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
  planningIdElement.textContent = `Planning ID: ${weddingData.planningId}`;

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

function renderTasks(tasks, settings) {
  tasksContainer.replaceChildren();

  if (!tasks || tasks.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No tasks added yet.";

    tasksContainer.append(emptyMessage);
    return;
  }

  tasks.forEach((task) => {
    const taskElement = document.createElement("article");
    taskElement.classList.add("task-item");

    if (task.completed) {
      taskElement.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.dataset.taskId = task.id;
    checkbox.setAttribute("aria-label", `Complete ${task.title}`);
    checkbox.classList.add("task-checkbox");

    const taskContent = document.createElement("div");
    taskContent.classList.add("task-content");

    const title = document.createElement("h3");
    title.textContent = task.title;
    title.classList.add("task-title");

    taskContent.append(title);

    if (task.description) {
      const description = document.createElement("p");
      description.textContent = task.description;
      description.classList.add("task-description");
      taskContent.append(description);
    }

    if (task.dueDate) {
      const dueDate = document.createElement("p");
      dueDate.textContent = formatDate(task.dueDate, settings.dateFormat);
      dueDate.classList.add("task-due-date");
      taskContent.append(dueDate);
    }

    const taskActions = document.createElement("div");
    taskActions.classList.add("task-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.taskId = task.id;
    editButton.classList.add("btn", "btn-secondary", "edit-task-btn");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.taskId = task.id;
    deleteButton.classList.add("btn", "btn-danger", "delete-task-btn");

    taskActions.append(editButton, deleteButton);

    taskElement.append(checkbox, taskContent, taskActions);
    tasksContainer.append(taskElement);
  });
}

function renderGuests(guests) {
  guestsContainer.replaceChildren();

  if (!guests || guests.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No guests added yet.";

    guestsContainer.append(emptyMessage);
    return;
  }

  guests.forEach((guest) => {
    const guestElement = document.createElement("article");
    guestElement.classList.add("guest-item");

    const guestContent = document.createElement("div");
    guestContent.classList.add("guest-content");

    const name = document.createElement("h3");
    name.textContent = `${guest.firstName} ${guest.lastName}`;
    name.classList.add("guest-name");

    const phone = document.createElement("p");
    phone.textContent = guest.phone;
    phone.classList.add("guest-phone");

    guestContent.append(name);

    if (guest.email) {
      const email = document.createElement("p");
      email.textContent = guest.email;
      email.classList.add("guest-email");
      guestContent.append(email);
    }

    guestContent.append(phone);

    const guestStatus = document.createElement("span");
    guestStatus.textContent = guest.confirmed ? "Confirmed" : "Pending";
    guestStatus.classList.add(
      "guest-status",
      guest.confirmed ? "confirmed" : "pending",
    );

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = guest.confirmed;
    checkbox.dataset.guestId = guest.id;
    checkbox.setAttribute(
      "aria-label",
      `Confirm attendance for ${guest.firstName} ${guest.lastName}`,
    );
    checkbox.classList.add("guest-checkbox");

    const guestActions = document.createElement("div");
    guestActions.classList.add("guest-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.guestId = guest.id;
    editButton.classList.add("btn", "btn-secondary", "edit-guest-btn");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.guestId = guest.id;
    deleteButton.classList.add("btn", "btn-danger", "delete-guest-btn");

    guestActions.append(editButton, deleteButton);

    const guestConfirmation = document.createElement("div");
    guestConfirmation.classList.add("guest-confirmation");

    guestConfirmation.append(guestStatus, checkbox);

    guestElement.append(guestContent, guestConfirmation, guestActions);
    guestsContainer.append(guestElement);
  });
}

function renderWishlist(wishlist, settings) {
  wishlistContainer.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistContainer.textContent = "Your wishlist is empty.";
    return;
  }

  wishlist.forEach((item) => {
    const card = document.createElement("article");
    card.classList.add("wishlist-card");

    // Image
    if (item.imageUrl) {
      const image = document.createElement("img");
      image.src = item.imageUrl;
      image.alt = item.title;
      image.classList.add("wishlist-image");

      image.addEventListener("error", () => {
        image.replaceWith(createImagePlaceholder());
      });

      card.append(image);
    } else {
      card.append(createImagePlaceholder());
    }

    // Item details
    const details = document.createElement("div");
    details.classList.add("wishlist-details");

    const title = document.createElement("h3");
    title.textContent = item.title;
    details.append(title);

    if (item.description) {
      const description = document.createElement("p");
      description.textContent = item.description;
      details.append(description);
    }

    if (item.price !== undefined && item.price !== null && item.price !== "") {
      const price = document.createElement("p");
      const currencyFormatter = new Intl.NumberFormat(navigator.language, {
        style: "currency",
        currency: settings.currency,
      });
      price.textContent = currencyFormatter.format(item.price);
      details.append(price);
    }

    if (item.url) {
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = "View product";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      details.append(link);
    }

    card.append(details);

    // Purchase status
    const status = document.createElement("div");
    status.classList.add("wishlist-status");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.purchased;
    checkbox.dataset.id = item.id;

    const label = document.createElement("label");
    label.textContent = item.purchased ? "Purchased" : "Pending";

    status.append(checkbox, label);
    card.append(status);

    // Actions
    const actions = document.createElement("div");
    actions.classList.add("wishlist-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.id = item.id;
    editButton.classList.add("btn", "btn-secondary", "edit-wishlist-item-btn");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.id = item.id;
    deleteButton.classList.add("btn", "btn-danger", "delete-wishlist-item-btn");

    actions.append(editButton, deleteButton);
    card.append(actions);

    wishlistContainer.append(card);
  });
}

function renderExpenses(expenses, settings) {
  expensesContainer.replaceChildren();

  if (expenses.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No expenses added yet.";

    expensesContainer.append(emptyMessage);
    return;
  }

  const currencyFormatter = new Intl.NumberFormat(navigator.language, {
    style: "currency",
    currency: settings.currency,
  });

  expenses.forEach((expense) => {
    const expenseElement = document.createElement("article");
    expenseElement.classList.add("expense-item");

    const expenseContent = document.createElement("div");
    expenseContent.classList.add("expense-content");

    const title = document.createElement("h3");
    title.textContent = expense.title;

    const category = document.createElement("p");
    category.textContent = expense.category;

    expenseContent.append(title, category);

    if (expense.description) {
      const description = document.createElement("p");
      description.textContent = expense.description;
      expenseContent.append(description);
    }

    const estimatedCost = document.createElement("p");
    estimatedCost.textContent = `Estimated: ${currencyFormatter.format(expense.estimatedCost)}`;

    const actualCost = document.createElement("p");
    actualCost.textContent = `Actual: ${currencyFormatter.format(expense.actualCost)}`;

    expenseContent.append(estimatedCost, actualCost);

    const paymentStatus = document.createElement("div");
    paymentStatus.classList.add("expense-payment-status");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = expense.paid;
    checkbox.dataset.expenseId = expense.id;
    checkbox.setAttribute("aria-label", `Mark ${expense.title} as paid`);

    const label = document.createElement("label");
    label.textContent = expense.paid ? "Paid" : "Pending";

    paymentStatus.append(checkbox, label);

    const actions = document.createElement("div");
    actions.classList.add("expense-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.expenseId = expense.id;
    editButton.classList.add("btn", "btn-secondary", "edit-expense-btn");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.expenseId = expense.id;
    deleteButton.classList.add("btn", "btn-danger", "delete-expense-btn");

    actions.append(editButton, deleteButton);

    expenseElement.append(expenseContent, paymentStatus, actions);
    expensesContainer.append(expenseElement);
  });
}

function renderCalendar(events, settings) {
  calendarContainer.replaceChildren();

  if (events.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No events added yet.";

    calendarContainer.append(emptyMessage);
    return;
  }

  const sortedEvents = sortEvents(events);

  sortedEvents.forEach((event) => {
    const eventElement = document.createElement("article");
    eventElement.classList.add("calendar-event");

    const eventContent = document.createElement("div");
    eventContent.classList.add("calendar-event-content");

    const title = document.createElement("h3");
    title.textContent = event.title;

    const date = document.createElement("p");
    date.textContent = formatDate(event.date, settings.dateFormat);

    eventContent.append(title, date);

    if (event.description) {
      const description = document.createElement("p");
      description.textContent = event.description;
      eventContent.append(description);
    }

    if (event.time) {
      const time = document.createElement("p");
      time.textContent = event.time;
      eventContent.append(time);
    }

    if (event.location) {
      const location = document.createElement("p");
      location.textContent = event.location;
      eventContent.append(location);
    }

    const actions = document.createElement("div");
    actions.classList.add("calendar-event-actions");

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.dataset.eventId = event.id;
    editButton.classList.add("btn", "btn-secondary", "edit-event-btn");

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.eventId = event.id;
    deleteButton.classList.add("btn", "btn-danger", "delete-event-btn");

    actions.append(editButton, deleteButton);

    eventElement.append(eventContent, actions);
    calendarContainer.append(eventElement);
  });
}

function sortEvents(events) {
  return [...events].sort((a, b) => {
    const dateComparison = a.date.localeCompare(b.date);

    if (dateComparison !== 0) {
      return dateComparison;
    }

    if (!a.time && !b.time) return 0;
    if (!a.time) return 1;
    if (!b.time) return -1;

    return a.time.localeCompare(b.time);
  });
}

function createImagePlaceholder() {
  const placeholder = document.createElement("div");
  placeholder.classList.add("wishlist-image-placeholder");
  placeholder.textContent = "No image available";

  return placeholder;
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
