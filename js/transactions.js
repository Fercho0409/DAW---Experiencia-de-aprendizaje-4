import { saveTransactions, saveBudget } from "./storage.js";
import { elements } from "./elements.js";

export let transactions = [];

export const renderTransactions = () => {
  elements.listCards.innerHTML = "";
  transactions
    .filter((t) => t.type === "ingreso")
    .forEach((t, i) => {
      const div = document.createElement("div");
      div.className =
        "tarjeta d-flex align-items-center justify-content-between border p-3 rounded";
      div.innerHTML = `
      <h4 class="tarjeta-titulo m-0">${t.description}</h4>
      <p class="tarjeta-monto m-0 fw-bolder ${
        t.tipo === "egreso" ? "text-danger" : "text-success"
      }">
        ${t.tipo === "egreso" ? "-" : "+"} ${t.amount}
      </p>
    `;
      elements.listCards.appendChild(div);
    });
};

export const updateSummary = () => {
  const incomes = transactions
    .filter((t) => t.type === "ingreso")
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "egreso")
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  const total = incomes - expenses;
  const percentage = incomes > 0 ? ((expenses * 100) / incomes).toFixed(2) : 0;

  elements.incomeAmount.textContent = `${
    parseFloat(incomes).toFixed(2) > 0 ? "+" : "-"
  } ${parseFloat(incomes).toFixed(2)}`;
  elements.expensesAmount.textContent = `- ${parseFloat(expenses).toFixed(2)}`;

  elements.currentBudget.textContent = `${total >= 0 ? "+" : "-"} ${Math.abs(
    total
  ).toFixed(2)}`;
  elements.percentageExpenses.textContent = `${percentage}%`;

  saveBudget(total);
};

export const addTransaction = (type, description, amount) => {
  transactions.push({ type, description, amount });
  saveTransactions(transactions);
  renderTransactions();
  updateSummary();
};
