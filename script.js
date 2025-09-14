// Converter functionality
const tempInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const resultDiv = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");

function convertTemperature() {
  if (!tempInput) return; // Skip if not on converter page

  const tempValue = tempInput.value;

  if (tempValue === "" || isNaN(tempValue)) {
    resultDiv.innerHTML = "❌ Please enter a valid number!";
    return;
  }

  const temp = parseFloat(tempValue);
  let converted = "";

  if (unitSelect.value === "C") {
    converted = `${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
  } else if (unitSelect.value === "F") {
    converted = `${((temp - 32) * 5/9).toFixed(2)} °C | ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
  } else if (unitSelect.value === "K") {
    converted = `${(temp - 273.15).toFixed(2)} °C | ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F`;
  }

  resultDiv.innerHTML = `✅ Converted: ${converted}`;
}

// Live conversion
if (tempInput) {
  tempInput.addEventListener("input", convertTemperature);
  unitSelect.addEventListener("change", convertTemperature);
}

// Reset button
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    tempInput.value = "";
    resultDiv.innerHTML = "Converted value will appear here...";
  });
}

// --- Page Transitions ---
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    const href = link.getAttribute("href");
    if (!href.startsWith("http") && !href.startsWith("#")) {
      e.preventDefault();
      document.body.classList.remove("fade-in");
      setTimeout(() => {
        window.location.href = href;
      }, 500);
    }
  });
});
