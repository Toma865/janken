const HAND_NAMES = ["グー", "チョキ", "パー"];
const counts = { win: 0, lose: 0, draw: 0 };

const playerHandEl = document.getElementById("playerHand");
const cpuHandEl = document.getElementById("cpuHand");
const outcomeEl = document.getElementById("outcome");
const winCountEl = document.getElementById("winCount");
const loseCountEl = document.getElementById("loseCount");
const drawCountEl = document.getElementById("drawCount");

function getRandomHand() {
  return Math.floor(Math.random() * 3);
}

// 0:グー 1:チョキ 2:パー
// (player - cpu + 3) % 3 が 0=あいこ, 1=負け, 2=勝ち
function judgeJanken(playerHand, cpuHand) {
  const diff = (playerHand - cpuHand + 3) % 3;
  if (diff === 0) return "draw";
  if (diff === 2) return "win";
  return "lose";
}

function renderResult(playerHand, cpuHand, result) {
  const labels = { win: "勝ち", lose: "負け", draw: "あいこ" };
  playerHandEl.textContent = HAND_NAMES[playerHand];
  cpuHandEl.textContent = HAND_NAMES[cpuHand];
  outcomeEl.textContent = labels[result];
  outcomeEl.className = result;
  counts[result] += 1;
  winCountEl.textContent = counts.win;
  loseCountEl.textContent = counts.lose;
  drawCountEl.textContent = counts.draw;
}

document.querySelectorAll("button.hand").forEach((button) => {
  button.addEventListener("click", () => {
    const playerHand = Number(button.dataset.hand);
    const cpuHand = getRandomHand();
    renderResult(playerHand, cpuHand, judgeJanken(playerHand, cpuHand));
  });
});

document.getElementById("reset").addEventListener("click", () => {
  counts.win = counts.lose = counts.draw = 0;
  winCountEl.textContent = "0";
  loseCountEl.textContent = "0";
  drawCountEl.textContent = "0";
  playerHandEl.textContent = "-";
  cpuHandEl.textContent = "-";
  outcomeEl.textContent = "-";
  outcomeEl.className = "";
});
