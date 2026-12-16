import { createWedding } from "./storage.js";
import { logIn } from "./state.js";

const planCreatedModal = document.getElementById("plan-created-modal");
const createdPlanningId = document.getElementById("created-planning-id");
const copyPlanningIdButton = document.getElementById("copy-planning-id");
const continueToPlannerButton = document.getElementById("continue-to-planner");

let pendingPlanningId = null;

const createPlanForm = document.getElementById("create-plan-form");
const createPlanModal = document.getElementById("create-plan-modal");
const accessPlanModal = document.getElementById("access-plan-modal");
const accessPlanForm = document.getElementById("access-plan-form");

const currencyByRegion = {
  AR: "ARS",
  US: "USD",
  CA: "CAD",
  MX: "MXN",
  BR: "BRL",
  CL: "CLP",
  CO: "COP",
  PE: "PEN",
  UY: "UYU",
  GB: "GBP",
  IE: "EUR",
  DE: "EUR",
  FR: "EUR",
  ES: "EUR",
  IT: "EUR",
  PT: "EUR",
  NL: "EUR",
  BE: "EUR",
  CH: "CHF",
  JP: "JPY",
  CN: "CNY",
  IN: "INR",
  AU: "AUD",
  NZ: "NZD",
};

function getInitialSettings() {
  const locale = navigator.language || "en-US";
  const region = new Intl.Locale(locale).region;

  const currency = currencyByRegion[region] || "USD";

  const dateParts = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date(2000, 10, 22));

  const dateFormat = dateParts
    .map((part) => {
      if (part.type === "day") return "DD";
      if (part.type === "month") return "MM";
      if (part.type === "year") return "YYYY";
      if (part.type === "literal") return part.value;
      return "";
    })
    .join("");

  return {
    currency,
    dateFormat,
  };
}

copyPlanningIdButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(pendingPlanningId);
    copyPlanningIdButton.textContent = "Copied!";
  } catch (error) {
    console.error("Unable to copy Planning ID:", error);
    copyPlanningIdButton.textContent = "Copy failed";
  }
});

continueToPlannerButton.addEventListener("click", () => {
  navigateToPlanner(pendingPlanningId, planCreatedModal);
});

createPlanForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(createPlanForm);

  const partnerOne = formData.get("partnerOne");
  const partnerTwo = formData.get("partnerTwo");
  const weddingDate = formData.get("weddingDate");

  try {
    const initialSettings = getInitialSettings();
    const planningId = createWedding(
      partnerOne,
      partnerTwo,
      weddingDate,
      initialSettings,
    );

    const loginResult = logIn(planningId);

    if (!loginResult.success) {
      console.error("Wedding plan was created, but login failed:", loginResult);
      return;
    }
    pendingPlanningId = planningId;

    bootstrap.Modal.getOrCreateInstance(createPlanModal).hide();
    createPlanModal.addEventListener("hidden.bs.modal", () => {
      if (!pendingPlanningId) return;
    
      createdPlanningId.textContent = pendingPlanningId;
    
      bootstrap.Modal.getOrCreateInstance(planCreatedModal).show();
    });
  } catch (error) {
    console.error("Unable to create wedding plan:", error);
  }
});

accessPlanForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(accessPlanForm);
  const planningId = formData.get("planningId");

  const loginResult = logIn(planningId);

  if (!loginResult.success) {
    console.error("Unable to access wedding plan:", loginResult);
    return;
  }

  navigateToPlanner(planningId, accessPlanModal);
});

function navigateToPlanner(planningId, modalElement) {
  sessionStorage.setItem("planningId", planningId);

  const modalInstance = bootstrap.Modal.getInstance(modalElement);
  modalInstance.hide();

  window.location.href = "./planner/index.html";
}
