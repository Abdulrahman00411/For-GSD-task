const button = document.getElementById("greet-btn");
const message = document.getElementById("message");
let clicks = 0;

button.addEventListener("click", () => {
  clicks += 1;
  message.textContent = `Hello from GitHub! Button clicked ${clicks} time(s).`;
});
