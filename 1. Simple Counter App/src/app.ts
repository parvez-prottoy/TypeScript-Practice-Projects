// Dom Elements
const counterDisplay = document.getElementById("counter") as HTMLSpanElement;
const incrementBtn = document.getElementById("increment") as HTMLButtonElement;
const decrementBtn = document.getElementById("decrement") as HTMLButtonElement;
const resetBtn = document.getElementById("reset") as HTMLButtonElement;

// Counter Initial Value
let counterValue: number = 0;

// Event Listeners
incrementBtn.addEventListener("click", () => {
  counterValue++;
  updateCounterDisplay("increment");
});
decrementBtn.addEventListener("click", () => {
  if (counterValue > 0) {
    counterValue--;
    updateCounterDisplay("decrement");
  } else {
    alert("Counter cannot go below zero.");
  }
});
resetBtn.addEventListener("click", () => {
  counterValue = 0;
  updateCounterDisplay("reset");
});

// Update Counter Display

function updateCounterDisplay(clickType: string = ""): void {
  counterDisplay.classList.remove("inc-color", "dec-color", "reset-color");
  if (clickType === "increment") {
    counterDisplay.classList.add("inc-color");
  } else if (clickType === "decrement") {
    counterDisplay.classList.add("dec-color");
  } else if (clickType === "reset") {
    counterDisplay.classList.add("reset-color");
  }
  counterDisplay.textContent = counterValue.toString();
}
