/* SAVE GOAL */
function saveGoal() {
  const goal = document.getElementById("goalName").value;
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  if (!goal || !start || !end) return;

  localStorage.setItem("goal", goal);
  localStorage.setItem("start", start);
  localStorage.setItem("end", end);

  window.location.href = "wallpaper.html";
}

/* WALLPAPER PAGE */
if (document.getElementById("calendar")) {
  const goal = localStorage.getItem("goal");
  const start = localStorage.getItem("start");
  const end = localStorage.getItem("end");

  if (!goal || !start || !end) {
    window.location.href = "index.html";
  }

  const calendar = document.getElementById("calendar");
  const title = document.getElementById("goalTitle");
  const daysLeftText = document.getElementById("daysLeft");
  const percentageText = document.getElementById("percentage");
  const metaText = document.getElementById("meta");

  title.innerText = goal;

  const startDate = new Date(start);
  const endDate = new Date(end);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const totalDays = Math.ceil((endDate - startDate) / 86400000);
  const daysPassed = Math.max(0, Math.floor((today - startDate) / 86400000));
  const daysLeft = Math.max(0, totalDays - daysPassed);

  const percentComplete = Math.min(
    100,
    Math.max(0, Math.round((daysPassed / totalDays) * 100))
  );

  for (let i = 0; i < totalDays; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");

    if (i < daysPassed) dot.classList.add("done");
    if (i === daysPassed) dot.classList.add("today");

    calendar.appendChild(dot);
  }

  daysLeftText.innerText = `${daysLeft} days left`;
  percentageText.innerText =
    percentComplete === 100 ? "Completed" : `${percentComplete}% completed`;

  /* Minimal utility text */
  metaText.innerText = `Day ${daysPassed + 1} of ${totalDays}`;
}
function goToFinish() {
  window.location.href = "finish.html";
}

if (document.getElementById("wallpaperLink")) {
  const linkInput = document.getElementById("wallpaperLink");

  // Generate correct URL automatically
  const baseUrl = window.location.origin;
  linkInput.value = `${baseUrl}/wallpaper.html`;
}

function copyLink() {
  const input = document.getElementById("wallpaperLink");
  input.select();
  input.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(input.value);
}
