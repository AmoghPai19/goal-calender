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

  let daysPassed = 0;
  let daysLeft = totalDays;
  let state = "running";

  if (today < startDate) {
    state = "upcoming";
  } else if (today > endDate) {
    state = "completed";
    daysPassed = totalDays;
    daysLeft = 0;
  } else {
    daysPassed = Math.floor((today - startDate) / 86400000);
    daysLeft = totalDays - daysPassed;
  }

  for (let i = 0; i < totalDays; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");

    if (state === "running") {
      if (i < daysPassed) dot.classList.add("done");
      if (i === daysPassed) dot.classList.add("today");
    }

    if (state === "completed") {
      dot.classList.add("done");
    }

    calendar.appendChild(dot);
  }

  if (state === "upcoming") {
    const daysToStart = Math.ceil((startDate - today) / 86400000);
    daysLeftText.innerText = `Starts in ${daysToStart} days`;
    percentageText.innerText = "0% completed";
    metaText.innerText = `Starts ${startDate.toDateString()}`;
  }

  if (state === "running") {
    const percent = Math.round((daysPassed / totalDays) * 100);
    daysLeftText.innerText = `${daysLeft} days left`;
    percentageText.innerText = `${percent}% completed`;
    metaText.innerText = `Day ${daysPassed + 1} of ${totalDays}`;
  }

  if (state === "completed") {
    daysLeftText.innerText = "Completed";
    percentageText.innerText = "100% completed";
    metaText.innerText = `Ended ${endDate.toDateString()}`;
  }
}

/* FINISH PAGE */
function goToFinish() {
  window.location.href = "finish.html";
}

if (document.getElementById("wallpaperLink")) {
  document.getElementById("wallpaperLink").value =
    `${window.location.origin}/wallpaper.html`;
}

function copyLink() {
  const input = document.getElementById("wallpaperLink");
  input.select();
  navigator.clipboard.writeText(input.value);
}
