import { saveListState, getListState, getTransactions } from "./storage.js";
import { elements } from "./elements.js";
import { clearForm } from "./utils.js";
import {
  transactions,
  updateSummary,
  addTransaction,
  renderTransactions,
} from "./transactions.js";

export let listCardsState = getListState();

export const alterBtnList = () => {
  const newState = listCardsState === "income" ? "expenses" : "income";

  if (newState === "expenses") {
    elements.expensesBtn.classList.add("active");
    elements.incomeBtn.classList.remove("active");
  } else {
    elements.incomeBtn.classList.add("active");
    elements.expensesBtn.classList.remove("active");
  }

  listCardsState = newState;
  saveListState(listCardsState);
};

elements.incomeBtn.addEventListener("click", () => {
  if (listCardsState === "income") return;

  alterBtnList();

  listCards.innerHTML = "";
  transactions
    .filter((t) => t.type === "ingreso")
    .forEach((t, i) => {
      const div = document.createElement("div");
      div.className =
        "tarjeta d-flex align-items-center justify-content-between border p-3 rounded";
      div.innerHTML = `
      <h4 class="tarjeta-titulo m-0">${t.description}</h4>
      <p class="tarjeta-monto m-0 text-success">+ ${parseFloat(
        t.amount
      ).toFixed(2)}</p>
    `;
      listCards.appendChild(div);
    });
});

elements.expensesBtn.addEventListener("click", () => {
  if (listCardsState === "expenses") return;

  alterBtnList();

  listCards.innerHTML = "";
  transactions
    .filter((t) => t.type === "egreso")
    .forEach((t, i) => {
      const div = document.createElement("div");
      div.className =
        "tarjeta d-flex align-items-center justify-content-between border p-3 rounded";
      div.innerHTML = `
      <h4 class="tarjeta-titulo m-0">${t.description}</h4>
      <p class="tarjeta-monto m-0 text-danger">- ${parseFloat(t.amount).toFixed(
        2
      )}</p>
    `;
      listCards.appendChild(div);
    });
});

elements.btnForm.addEventListener("click", () => {
  const type =
    elements.selectType.value === "1"
      ? "ingreso"
      : elements.selectType.value === "0"
      ? "egreso"
      : null;
  const description = elements.descriptionInput.value.trim();
  const amount = elements.amountInput.value.trim();

  const constraints = {
    opcion: {
      presence: {
        message: "Debe seleccionar una opción",
      },
    },
    descripcion: {
      presence: true,
      length: {
        minimum: 10,
        message: "Debe tener al menos 10 caracteres",
      },
    },
    monto: {
      presence: true,
      numericality: {
        greaterThanOrEqualTo: 0,
        message: "Debe ser un número válido",
      },
      format: {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: "El monto debe tener hasta dos decimales",
      },
    },
  };

  const result = validate(
    {
      opcion: type,
      descripcion: description,
      monto: amount,
    },
    constraints
  );

  if (result) {
    if (result.opcion) {
      elements.optinsFormGroup.classList.add("is-invalid");
      elements.selectType.classList.add("is-invalid");
      elements.optionFormMessage.innerHTML = result.opcion[0].replace(
        "Opcion ",
        ""
      );
    } else {
      elements.optinsFormGroup.classList.remove("is-invalid");
      elements.selectType.classList.remove("is-invalid");
      elements.optionFormMessage.innerHTML = "";
    }

    if (result.descripcion) {
      elements.descriptionFormGroup.classList.add("is-invalid");
      elements.descriptionInput.classList.add("is-invalid");
      elements.descriptionFormMessage.innerHTML = result.descripcion[0].replace(
        "Descripcion ",
        ""
      );
    } else {
      elements.descriptionFormGroup.classList.remove("is-invalid");
      elements.descriptionInput.classList.remove("is-invalid");
      elements.descriptionFormMessage.innerHTML = "";
    }

    if (result.monto) {
      elements.amountFormGroup.classList.add("is-invalid");
      elements.amountInput.classList.add("is-invalid");
      elements.amountFormMessage.innerHTML = result.monto[0].replace(
        "Monto ",
        ""
      );
    } else {
      elements.amountFormGroup.classList.remove("is-invalid");
      elements.amountInput.classList.remove("is-invalid");
      elements.amountFormMessage.innerHTML = "";
    }
  } else {
    clearForm();

    addTransaction(type, description, amount);

    Toastify({
      text: "Transacción agregada",
      duration: 3000,
      close: true,
      gravity: "bottom",
      position: "right",
      stopOnFocus: true,
    }).showToast();
  }
});

export const initializeTransactions = () => {
  const stored = getTransactions();
  transactions.length = 0;
  transactions.push(...stored);

  listCardsState = getListState();
  if (listCardsState === "income") {
    elements.incomeBtn.classList.add("active");
    elements.expensesBtn.classList.remove("active");
  } else {
    elements.expensesBtn.classList.add("active");
    elements.incomeBtn.classList.remove("active");
  }

  // Renderizar según el estado
  renderTransactions();
  updateSummary();
};
