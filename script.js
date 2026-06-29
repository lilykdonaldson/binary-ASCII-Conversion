const bitValues = [128, 64, 32, 16, 8, 4, 2, 1];
const bits = Array(8).fill(0);

const byteEl = document.getElementById("byte");
const asciiGrid = document.getElementById("asciiGrid");
const targetInput = document.getElementById("targetNumber");
const targetForm = document.getElementById("targetForm");
const remainingValue = document.getElementById("remainingValue");
const decimalValue = document.getElementById("decimalValue");
const binaryValue = document.getElementById("binaryValue");
const message = document.getElementById("message");
const resetBitsButton = document.getElementById("resetBits");
const randomLetterButton = document.getElementById("randomLetter");

function getTarget() {
  const value = Number(targetInput.value);

  if (targetInput.value.trim() === "" || Number.isNaN(value)) {
    return null;
  }

  return value;
}

function getDecimalValue() {
  return bits.reduce((sum, bit, index) => sum + bit * bitValues[index], 0);
}

function getBinaryString() {
  return bits.join("");
}

function setMessage(text, type = "") {
  message.className = `message ${type}`.trim();
  message.textContent = text;
}

function updateDisplay() {
  const target = getTarget();
  const decimal = getDecimalValue();
  const binary = getBinaryString();

  decimalValue.textContent = decimal;
  binaryValue.textContent = binary;

  if (target === null) {
    remainingValue.textContent = 0;
    setMessage("Enter a target number to begin.");
    return;
  }

  if (!Number.isInteger(target) || target < 0 || target > 255) {
    remainingValue.textContent = "—";
    setMessage("Use a whole number from 0 to 255. One byte can only represent 0–255.", "error");
    return;
  }

  const remaining = target - decimal;
  remainingValue.textContent = remaining;

  if (remaining === 0) {
    setMessage(`Correct! ${target} in 8-bit binary is ${binary}.`, "success");
  } else if (remaining > 0) {
    setMessage(`Keep going. You still need ${remaining} more.`, "warning");
  } else {
    setMessage(`Too high. Turn off ${Math.abs(remaining)} worth of bits.`, "error");
  }
}

function renderByte() {
  byteEl.innerHTML = "";

  bitValues.forEach((value, index) => {
    const exponent = 7 - index;

    const bit = document.createElement("div");
    bit.className = "bit";

    const exponentEl = document.createElement("div");
    exponentEl.className = "exponent";
    exponentEl.textContent = exponent;

    const placeValue = document.createElement("div");
    placeValue.className = "place-value";
    placeValue.textContent = value;

    const button = document.createElement("button");
    button.className = "bit-button";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", `Toggle ${value} place`);

    const bitNumber = document.createElement("span");
    bitNumber.className = "bit-number";
    bitNumber.textContent = bits[index];

    const checkbox = document.createElement("span");
    checkbox.className = "checkbox-mark";
    checkbox.textContent = "☐";
    checkbox.setAttribute("aria-hidden", "true");

    button.append(bitNumber, checkbox);

    button.addEventListener("click", () => {
      bits[index] = bits[index] === 0 ? 1 : 0;
      bitNumber.textContent = bits[index];
      button.setAttribute("aria-pressed", String(bits[index] === 1));
      checkbox.textContent = bits[index] === 1 ? "☑" : "☐";
      updateDisplay();
    });

    bit.append(exponentEl, placeValue, button);
    byteEl.appendChild(bit);
  });
}

function renderAsciiGrid() {
  asciiGrid.innerHTML = "";

  for (let code = 65; code <= 90; code += 1) {
    const letter = String.fromCharCode(code);

    const card = document.createElement("button");
    card.className = "ascii-card";
    card.type = "button";
    card.setAttribute("aria-label", `Set target to ${letter}, ASCII decimal ${code}`);

    const letterEl = document.createElement("span");
    letterEl.className = "ascii-letter";
    letterEl.textContent = letter;

    const numberEl = document.createElement("span");
    numberEl.className = "ascii-number";
    numberEl.textContent = code;

    card.append(letterEl, numberEl);

    card.addEventListener("click", () => {
      targetInput.value = code;
      updateDisplay();
      targetInput.focus();
    });

    asciiGrid.appendChild(card);
  }
}

function resetBits() {
  bits.fill(0);
  renderByte();
  updateDisplay();
}

function setRandomLetterTarget() {
  const code = 65 + Math.floor(Math.random() * 26);
  targetInput.value = code;
  resetBits();
}

targetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateDisplay();
});

targetInput.addEventListener("input", updateDisplay);
resetBitsButton.addEventListener("click", resetBits);
randomLetterButton.addEventListener("click", setRandomLetterTarget);

renderByte();
renderAsciiGrid();
updateDisplay();
