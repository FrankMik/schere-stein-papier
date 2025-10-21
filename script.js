// --- Globale Variablen ---
const choices = ["Schere", "Stein", "Papier"];
let selectedChoice = null;
let playerWins = 0;
let computerWins = 0;

const sounds = {
  win: document.getElementById("winSound"),
  lose: document.getElementById("loseSound"),
  tie: document.getElementById("tieSound")
};

// Sicherheitsmaßnahme gegen Autoplay-Blocker
window.addEventListener("click", () => {
  sounds.win.load();
  sounds.lose.load();
  sounds.tie.load();
}, { once: true });

// --- Dropdown-Auswahl ---
document.querySelectorAll(".dropdown-item").forEach(item => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    const choice = this.getAttribute("data-choice");
    selectedChoice = choice;

    // Dropdown zurücksetzen auf „Wähle…“
    document.getElementById("playerDropdown").textContent = "Wähle…";

    // Spielerbild sofort zeigen
    const playerImage = document.getElementById("playerImage");
    playerImage.src = `img/${choice}.png`;
    playerImage.classList.remove("hidden");

    // Computerbild ausblenden
    document.getElementById("computerImage").classList.add("hidden");

    // Ergebnis löschen
    document.getElementById("result").textContent = "";
  });
});

// --- Spiellogik ---
function getRandomChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(player, computer) {
  if (player === computer) return "Unentschieden!";
  if (
    (player === "Schere" && computer === "Papier") ||
    (player === "Stein" && computer === "Schere") ||
    (player === "Papier" && computer === "Stein")
  ) {
    playerWins++;
    return "Du gewinnst!";
  } else {
    computerWins++;
    return "Computer gewinnt!";
  }
}

// --- Hauptfunktion ---
document.getElementById("playBtn").addEventListener("click", function () {
  // Keine Auswahl? -> Hinweis
  if (!selectedChoice) {
    alert("Bitte wähle zuerst Schere, Stein oder Papier!");
    return;
  }

  const playerChoice = selectedChoice;
  const playerImage = document.getElementById("playerImage");
  const computerImage = document.getElementById("computerImage");
  const resultDiv = document.getElementById("result");

  // Karussell-Animation für Computer
  let intervalCount = 0;
  const interval = setInterval(() => {
    const random = getRandomChoice();
    computerImage.src = `img/${random}.png`;
    computerImage.classList.remove("hidden");
    computerImage.classList.toggle("spin");
    intervalCount++;
  }, 150);

  // Nach 1,5 Sekunden echtes Ergebnis zeigen
  setTimeout(() => {
    clearInterval(interval);
    const computerChoice = getRandomChoice();
    computerImage.src = `img/${computerChoice}.png`;

    const resultText = determineWinner(playerChoice, computerChoice);

    // Sounds
    if (resultText === "Du gewinnst!") {
      sounds.win.play();
    } else if (resultText === "Computer gewinnt!") {
      sounds.lose.play();
    } else {
      sounds.tie.play();
    }

    // Ergebnis anzeigen
    resultDiv.className = `mt-4 fs-3 fw-bold ${
      resultText === "Du gewinnst!" ? "text-success" :
      resultText === "Computer gewinnt!" ? "text-danger" : "text-warning"
    }`;
    resultDiv.textContent = `${resultText} (Computer wählte ${computerChoice})`;

    // Punktestand aktualisieren
    document.getElementById("score").textContent = `Spieler: ${playerWins} | Computer: ${computerWins}`;

    // Prüfen auf Spielende (3 Siege)
    if (playerWins === 3) {
      setTimeout(() => alert("🎉 Du hast das Spiel gewonnen!"), 200);
      playerWins = 0;
      computerWins = 0;
    } else if (computerWins === 3) {
      setTimeout(() => alert("💻 Computer hat das Spiel gewonnen!"), 200);
      playerWins = 0;
      computerWins = 0;
    }

    // Nach Runde zurücksetzen (neue Wahl nötig)
    selectedChoice = null;
    document.getElementById("playerDropdown").textContent = "Wähle…";
  }, 1500);
});
