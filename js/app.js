// Show current time, updated every second
function updateTime() {
  document.getElementById("time").textContent = new Date().toLocaleTimeString();
}
updateTime();
setInterval(updateTime, 1000);

// Simple click counter
let count = 0;
document.getElementById("btn").addEventListener("click", function () {
  count++;
  document.getElementById("count").textContent = count;
});
