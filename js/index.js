import { handleGetCurrentDate } from "./utils.js";
import { initializeTransactions } from "./events.js";

document.addEventListener("DOMContentLoaded", () => {
  initializeTransactions();
  handleGetCurrentDate();
});
