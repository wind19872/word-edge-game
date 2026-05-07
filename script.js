let words = [];
let current = 0;
let lives = 3;
let seconds = 60;
let timer;

function startGame(level) {
  fetch("words.json")
    .then(res => res.json())
    .then(data => {
      words = data.filter(w => w.level === level);
      document.getElementById("home").classList.add("hidden");
      document.getElementById("game").classList.remove("hidden");
      loadWord();
      startTimer();
    });
}

function loadWord() {
  const w = words[current];
  document.getElementById("meaning").innerText = w.meaning;
  document.getElementById("example").innerText = w.example;
  document.getElementById("hint").innerText = w.hint;
  document.getElementById("hint").classList.add("hidden");
  document.getElementById("level").innerText = `Lv.${current + 1}`;
  document.getElementById("input").value = "";
}

function checkAnswer() {
  const input = document.getElementById("input").value.trim().toLowerCase();
  if (input === words[current].word.toLowerCase()) {
    nextWord();
  } else {
    lives--;
    document.getElementById("lives").innerText = "❤️".repeat(lives);
    document.getElementById("hint").classList.remove("hidden");
    if (lives === 0) {
      alert("挑战失败，刷新重来");
      location.reload();
    }
  }
}

function nextWord() {
  current++;
  if (current >= words.length) {
    showReport();
    return;
  }
  loadWord();
}

function startTimer() {
  clearInterval(timer);
  seconds = 60;
  timer = setInterval(() => {
    document.getElementById("timer").innerText = seconds + "s";
    if (--seconds < 0) {
      alert("时间到！");
      location.reload();
    }
  }, 1000);
}

function showReport() {
  clearInterval(timer);
  document.getElementById("game").classList.add("hidden");
  document.getElementById("report").classList.remove("hidden");
  document.getElementById("summary").innerText =
    `你成功挑战了 ${words.length} 个单词！`;
}