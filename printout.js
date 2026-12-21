// Prints a running summary onto the receipt. Load after app.js:
// it reuses billEl, peopleEl, tipPercent and money from there.
const printout = document.createElement("div");
printout.className = "printout";
document.querySelector(".inputs").append(printout);

const addLine = (name) => {
  const line = document.createElement("div");
  line.className = `line line-${name}`;
  line.innerHTML = "<div><p><span></span><span></span></p></div>";
  printout.append(line);
  return line;
};

const [head, billLine, tipLine, splitLine, sumLine] = [
  "head",
  "bill",
  "tip",
  "split",
  "sum",
].map(addLine);

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function setLine(line, show, label = "", value = "") {
  const wasOpen = line.classList.contains("is-open");
  line.classList.toggle("is-open", show);
  if (!show) return; // keep the old text while the line rolls back up

  const [labelEl, valueEl] = line.querySelectorAll("span");
  const changed = valueEl.textContent !== value;
  labelEl.textContent = label;
  valueEl.textContent = value;

  // A line already on the paper blinks when its value changes.
  if (wasOpen && changed && !reducedMotion.matches) {
    valueEl.animate([{ opacity: 0.2 }, { opacity: 1 }], 300);
  }
}

function print() {
  const bill = parseFloat(billEl.value) || 0;
  const people = parseInt(peopleEl.value, 10) || 0;
  const tip = (bill * tipPercent) / 100;

  setLine(head, bill > 0 || people > 0);
  setLine(billLine, bill > 0, "Bill", money.format(bill));
  setLine(tipLine, bill > 0, `Tip ${tipPercent}%`, money.format(tip));
  setLine(
    splitLine,
    people > 0,
    "Split",
    `${people} ${people === 1 ? "person" : "people"}`,
  );
  setLine(sumLine, bill > 0, "Grand total", money.format(bill + tip));
}

// These run after app.js's own listeners, so the values are already cleaned.
[billEl, peopleEl, document.getElementById("custom-tip")].forEach((el) =>
  el.addEventListener("input", print),
);
document
  .querySelectorAll(".tip, .reset")
  .forEach((el) => el.addEventListener("click", print));
print();
