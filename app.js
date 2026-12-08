const billEl = document.getElementById("input-bill");
const customEl = document.getElementById("custom-tip");
const peopleEl = document.getElementById("input-people");
const errorEl = document.getElementById("people-error");
const tipBtns = document.querySelectorAll(".tip");
const [tipOut, totalOut] = document.querySelectorAll(".amount");
const resetBtn = document.querySelector(".reset");

const DEFAULT_TIP = 15;
let tipPercent = DEFAULT_TIP;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Keep digits only, with at most one dot and two decimals.
const cleanDecimal = (v) => v.replace(/[^\d.]/g, "").match(/^\d*\.?\d{0,2}/)[0];
const cleanInt = (v) => v.replace(/\D/g, "");

function selectPreset(percent) {
  tipBtns.forEach((btn) => {
    btn.setAttribute(
      "aria-pressed",
      String(Number(btn.dataset.tip) === percent),
    );
  });
}

function render() {
  const bill = parseFloat(billEl.value) || 0;
  // An empty field counts as one person; only an explicit 0 is an error.
  const people = peopleEl.value === "" ? 1 : parseInt(peopleEl.value, 10);
  const invalid = people < 1;

  errorEl.classList.toggle("is-visible", invalid);
  peopleEl.setAttribute("aria-invalid", String(invalid));

  const tip = invalid ? 0 : (bill * tipPercent) / 100 / people;
  const total = invalid ? 0 : (bill + (bill * tipPercent) / 100) / people;
  tipOut.textContent = money.format(tip);
  totalOut.textContent = money.format(total);

  resetBtn.disabled = !(
    billEl.value ||
    customEl.value ||
    peopleEl.value ||
    tipPercent !== DEFAULT_TIP
  );
}

billEl.addEventListener("input", () => {
  billEl.value = cleanDecimal(billEl.value);
  render();
});

peopleEl.addEventListener("input", () => {
  peopleEl.value = cleanInt(peopleEl.value);
  render();
});

tipBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipPercent = Number(btn.dataset.tip);
    customEl.value = "";
    selectPreset(tipPercent);
    render();
  });
});

customEl.addEventListener("input", () => {
  customEl.value = cleanInt(customEl.value).slice(0, 3);
  tipPercent = customEl.value === "" ? DEFAULT_TIP : Number(customEl.value);
  selectPreset(customEl.value === "" ? DEFAULT_TIP : null);
  render();
});

resetBtn.addEventListener("click", () => {
  billEl.value = "";
  customEl.value = "";
  peopleEl.value = "";
  tipPercent = DEFAULT_TIP;
  selectPreset(DEFAULT_TIP);
  render();
  billEl.focus();
});

render();
