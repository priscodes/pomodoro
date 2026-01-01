// alarm

const alarmSound = new Audio("alarm.mp3");
function playAlarm() {
  alarmSound.currentTime = 0;
  alarmSound.play();
}

function stopAlarm() {
  alarmSound.pause();
  alarmSound.currentTime = 0;
}

// main timer

const mainContainer = document.querySelector(".timecontainer");
const mainCircle = mainContainer.querySelector(".progress-ring-circle");
const mainText = mainContainer.querySelector(".progressbar-number");

const mainRadius = 70;
const mainCirc = 2 * Math.PI * mainRadius;
mainCircle.style.strokeDasharray = mainCirc;
mainCircle.style.strokeDashoffset = mainCirc;

let mainTotal = 25 * 60;
let mainLeft = mainTotal;
let mainTimer = null;

function mainRender() {
  const progress = mainLeft / mainTotal;
  mainCircle.style.strokeDashoffset = mainCirc - progress * mainCirc;
  const m = Math.floor(mainLeft / 60);
  const s = mainLeft % 60;
  mainText.textContent = `${m}:${s.toString().padStart(2,"0")}`;
}

function startMain() {
  if (mainTimer) return;

  mainTimer = setInterval(() => {
    mainLeft--;
    mainRender();

    if (mainLeft <= 0) {
      clearInterval(mainTimer);
      mainTimer = null;
      playAlarm();
    }
  }, 1000);
}

function pauseMain() {
  clearInterval(mainTimer);
  mainTimer = null;
}

function resetMain() {
  pauseMain();
  stopAlarm();
  mainLeft = mainTotal;
  mainRender();
}

document.getElementById("startBtn").onclick = startMain;
document.getElementById("pausebtn").onclick = pauseMain;
document.getElementById("resetBtn").onclick = resetMain;

// change time button

document.getElementById("changet").onclick = () => {
  const input = prompt("Enter time (minutes)", Math.floor(mainTotal / 60));
  if(!input) return;
  const minutes = parseInt(input,10);
  if(isNaN(minutes) || minutes <= 0) return;
  pauseMain();
  mainTotal = minutes * 60;
  mainLeft = mainTotal;
  mainRender();
};

// clickable main timer text

mainText.style.cursor = "pointer";
mainText.onclick = () => {
  const input = prompt("Enter time (minutes)", Math.floor(mainTotal / 60));
  if (!input) return;
  const minutes = parseInt(input, 10);
  if (isNaN(minutes) || minutes <= 0) return;
  pauseMain();
  mainTotal = minutes * 60;
  mainLeft = mainTotal;
  mainRender();
};

mainRender();

// break timer pop up

const breakPopup = document.getElementById("breakPopup");
const breakBox = breakPopup.querySelector(".timer-popup");
const breakCircle = breakBox.querySelector("#breakCircle");
const breakText = breakBox.querySelector(".progressbar-number");

const breakAlarmSound = new Audio("alarm.mp3");

const breakRadius = parseFloat(breakCircle.getAttribute("r"));
const breakCirc = 2 * Math.PI * breakRadius;
breakCircle.style.strokeDasharray = breakCirc;
breakCircle.style.strokeDashoffset = breakCirc;

let breakTotal = 5 * 60;
let breakLeft = breakTotal;
let breakTimer = null;

function breakRender() {
  const progress = breakLeft / breakTotal;
  breakCircle.style.strokeDashoffset = breakCirc - progress * breakCirc;
  const m = Math.floor(breakLeft / 60);
  const s = breakLeft % 60;
  breakText.textContent = `${m}:${s.toString().padStart(2,"0")}`;
}

function startBreak() {
  if (breakTimer) return;

  breakTimer = setInterval(() => {
    breakLeft--;
    breakRender();

    if (breakLeft <= 0) {
      clearInterval(breakTimer);
      breakTimer = null;
      playBreakAlarm();
    }
  }, 1000);
}

function pauseBreak() {
  clearInterval(breakTimer);
  breakTimer = null;
}

function resetBreak() {
  pauseBreak();
  stopBreakAlarm();
  breakLeft = breakTotal;
  breakRender();
}

document.getElementById("addb").onclick = () => {
  resetBreak();
  breakPopup.style.display = "flex";
};

document.getElementById("popupStart").onclick = startBreak;
document.getElementById("popupPause").onclick = pauseBreak;
document.getElementById("popupReset").onclick = resetBreak;

document.getElementById("closePopup").onclick = () => {
  resetBreak();
  breakPopup.style.display = "none";
};

// break alarm helpers

function playBreakAlarm() {
  breakAlarmSound.currentTime = 0;
  breakAlarmSound.play();
}

function stopBreakAlarm() {
  breakAlarmSound.pause();
  breakAlarmSound.currentTime = 0;
}

breakRender();

// clickable break timer text

breakText.style.cursor = "pointer";
breakText.onclick = () => {
  const input = prompt("Enter break time (minutes)", Math.floor(breakTotal / 60));
  if (!input) return;
  const minutes = parseInt(input, 10);
  if (isNaN(minutes) || minutes <= 0) return;
  pauseBreak();
  breakTotal = minutes * 60;
  breakLeft = breakTotal;
  breakRender();
};

breakRender();

//draggable pop ups

function makeDraggable(popupBox) {
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  popupBox.addEventListener("mousedown", e => {
    dragging = true;
    const rect = popupBox.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    popupBox.style.position = "fixed";
    popupBox.style.zIndex = 1000;
  });

  document.addEventListener("mousemove", e => {
    if (!dragging) return;
    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;
    const maxX = window.innerWidth - popupBox.offsetWidth;
    const maxY = window.innerHeight - popupBox.offsetHeight;
    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));
    popupBox.style.left = `${x}px`;
    popupBox.style.top = `${y}px`;
  });

  document.addEventListener("mouseup", () => {
    dragging = false;
  });
}

makeDraggable(breakBox);

// HIDE POPUP

const hidePopup = document.getElementById("hidePopup");
const hideBox = hidePopup.querySelector(".popup");
const hideBtn = document.getElementById("hidet");
const closeHide = document.getElementById("closeHide");

hideBtn.onclick = () => {
  hidePopup.style.display = "flex";
};

closeHide.onclick = () => {
  hidePopup.style.display = "none";
};

makeDraggable(hideBox);

// muisc pop up

const musicPopup = document.getElementById("musicPopup");
const musicBtn = document.getElementById("music");
const closeMusic = document.getElementById("closeMusic");

musicBtn.onclick = () => {
  musicPopup.style.display = "flex";
};

closeMusic.onclick = () => {
  musicPopup.style.display = "none";
};

// dark mode toggle

const darkToggle = document.getElementById("darkToggle");

// loads the browsers mode first

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  darkToggle.checked = true;
}

// toggles the mode

darkToggle.addEventListener("change", () => {
  const isDark = darkToggle.checked;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
