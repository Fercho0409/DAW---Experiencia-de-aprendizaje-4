import { elements } from "./elements.js";
import { months } from "./constants.js";

export const handleGetCurrentDate = () => {
  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  elements.budgetTitle.textContent =
    "Presupuesto de " + months[month] + " " + year;
};

export const clearForm = () => {
  elements.selectType.value = null;
  elements.optinsFormGroup.classList.remove("is-invalid");
  elements.selectType.classList.remove("is-invalid");
  elements.optionFormMessage.innerHTML = "";

  elements.descriptionInput.value = "";
  elements.descriptionFormGroup.classList.remove("is-invalid");
  elements.descriptionInput.classList.remove("is-invalid");
  elements.descriptionFormMessage.innerHTML = "";

  elements.amountInput.value = "";
  elements.amountFormGroup.classList.remove("is-invalid");
  elements.amountInput.classList.remove("is-invalid");
  elements.amountFormMessage.innerHTML = "";
};
