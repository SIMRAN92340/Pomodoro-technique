let time = 25 * 60;
let timerInterval = null;
let pomodoroCount = localStorage.getItem("count") || 0;

document.getElementById("count").innerText = pomodoroCount;

function updateDisplay() {
  let min = Math.floor(time / 60);
  let sec = time % 60;
  sec = sec < 10 ? "0" + sec : sec;
  document.getElementById("timer").innerText = `${min}:${sec}`;
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      pomodoroCount++;
      localStorage.setItem("count", pomodoroCount);
      document.getElementById("count").innerText = pomodoroCount;
      alert("Pomodoro Complete 🎉");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  time = 25 * 60;
  updateDisplay();
}

// TASK FEATURE
function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (!taskText) return;

  let li = document.createElement("li");
  li.innerText = taskText;

  li.onclick = () => li.style.textDecoration = "line-through";

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

updateDisplay();