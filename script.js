function createToaster(config) {
  let box = document.querySelector(".container");

  return function (str) {
    // created div element
    let div = document.createElement("div");

    //Addes the "notification-box" class to div element
    div.classList.add("notification-box");

    //Added message (str) to div element
    div.textContent = str;
    box.appendChild(div);

    if (config.theme === "light") {
      div.style.backgroundColor = "#65c58aff";
    } else {
      div.style.backgroundColor = "#555";
    }

    setTimeout(() => {
      box.removeChild(div);
    }, (config.duration / 2) * 1000);
  };
}

let toaster = createToaster({
        duration: 3,
        theme: "light",
    });
// Function to show the notifications
function showNotifications() {
  toaster("Mission ready! Let’s go, champ 🏆.");

  setTimeout(() => {
    toaster("New rewards are waiting for you 🎁");
  }, 2500);

  setTimeout(() => {
    toaster("Take a short break… then crush the next task 😄");
  }, 2000);

  setTimeout(() => {
    toaster("Don’t stop now—you’re doing great! 🚀");
  }, 1500);
}

// Run once on load
showNotifications();

// Refresh button logic
document.getElementById("refreshBtn").addEventListener("click", () => {
  showNotifications();
});
