export const getTransactions = () =>
  JSON.parse(localStorage.getItem("transactions")) || [];

export const saveTransactions = (transactions) =>
  localStorage.setItem("transactions", JSON.stringify(transactions));

export const getBudget = () => localStorage.getItem("budget") || "00.00";

export const saveBudget = (budget) =>
  localStorage.setItem("budget", budget.toFixed(2));

export const getListState = () =>
  localStorage.getItem("listCardsState") || "income";

export const saveListState = (state) =>
  localStorage.setItem("listCardsState", state);
