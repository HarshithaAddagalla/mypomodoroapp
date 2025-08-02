let timerInterval;
let totalSeconds;

const quotes = [
  "When you feel like quitting, think about why you started.",
  "Dream big. Start small. But most of all, start.",
  "You don’t need to be perfect to start. You just need to start.",
  "Breathe. Believe. Bloom. 🌸",
  "Focus on the step in front of you, not the whole staircase.",
  "Slow progress is better than no progress.",
  "Create quietly. Let your success make the noise."
];

function loadQuote() {
  const quoteBox = document.getElementById("quoteBox");
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteBox.textContent = randomQuote;
}

// Load a quote on page load
window.onload = function() {
  loadQuote();
  // If you already have window.onload elsewhere, just call loadQuote() there
};


function startTimer() {
  const minutesInput = document.getElementById("minutes");
  const timerDisplay = document.getElementById("timer");

  let minutes = parseInt(minutesInput.value);

  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter a valid number of minutes.");
    return;
  }

  totalSeconds = minutes * 60;
  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "Time's up!";
      return;
    }

    totalSeconds--;

    let min = Math.floor(totalSeconds / 60);
    let sec = totalSeconds % 60;
    timerDisplay.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  const minutesInput = document.getElementById("minutes");
  const timerDisplay = document.getElementById("timer");

  let minutes = parseInt(minutesInput.value);
  totalSeconds = minutes * 60;
  timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:00`;
}

function changeBackground() {
  const bgValue = document.getElementById("bgSelect").value;
  const body = document.body;

  if (bgValue === "1") {
    body.style.backgroundImage = "url('Anime2.png')";
  } else if (bgValue === "2") {
    body.style.backgroundImage = "url('Image1.jpg')";
  } else if (bgValue === "3") {
    body.style.backgroundImage = "url('wallhaven.jpg')";
  }
}
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

