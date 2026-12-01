// VARIABLES:
// Connect HTML elements to JavaScript variables
const toggleInstructionsBtn = document.getElementById("toggle-instructions-btn");
const instructionsPanel = document.getElementById("instructions-panel");

// EVENT LISTENER:
// Shows or hides the instructions panel when the button is clicked
toggleInstructionsBtn.addEventListener("click", function () {
  // Toggle the "hidden" CSS class on the instructions panel
  instructionsPanel.classList.toggle("hidden");

  // Update the button text depending on whether instructions are hidden
  if (instructionsPanel.classList.contains("hidden")) {
    toggleInstructionsBtn.textContent = "Show Instructions";
  } else {
    toggleInstructionsBtn.textContent = "Hide Instructions";
  }
});