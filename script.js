const missions = [
  { name: "Synthesize water", formula: "H₂O", atoms: ["H", "H", "O"], copy: "Combine the required atoms to complete the formula.", intel: "Water is essential for field medicine and industrial cooling." },
  { name: "Forge carbon dioxide", formula: "CO₂", atoms: ["C", "O", "O"], copy: "Build the gas used in fire suppression systems.", intel: "Carbon dioxide can displace oxygen and suppress flames." },
  { name: "Produce ammonia", formula: "NH₃", atoms: ["N", "H", "H", "H"], copy: "Combine one nitrogen atom with three hydrogens.", intel: "Ammonia was vital to fertilizer and chemical manufacturing." },
  { name: "Create methane", formula: "CH₄", atoms: ["C", "H", "H", "H", "H"], copy: "Assembly line one carbon with four hydrogens.", intel: "Methane is the simplest hydrocarbon and a useful fuel." },
  { name: "Compound the laboratory", formula: "CNO", atoms: ["C", "N", "O"], copy: "Complete the final mixed-element synthesis.", intel: "The laboratory has cleared you for independent field research." }
];

let missionIndex = 0;
let chamberAtoms = [];
let score = 0;
let attempts = 0;

const chamber = document.querySelector("#chamber");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#result-dialog");

function renderMission() {
  const mission = missions[missionIndex];
  chamberAtoms = [];
  document.querySelector("#mission-name").textContent = mission.name;
  document.querySelector("#mission-copy").textContent = mission.copy;
  document.querySelector("#target").textContent = mission.formula;
  document.querySelector("#intel-number").textContent = String(missionIndex + 1).padStart(2, "0");
  document.querySelector("#intel-text").textContent = mission.intel;
  document.querySelector("#progress-text").textContent = `${missionIndex + 1} / ${missions.length}`;
  document.querySelector("#progress-bar").style.width = `${((missionIndex + 1) / missions.length) * 100}%`;
  renderChamber();
}

function renderChamber() {
  chamber.querySelectorAll(".placed-atom").forEach((atom) => atom.remove());
  emptyState.hidden = chamberAtoms.length > 0;
  chamberAtoms.forEach((atom) => {
    const element = document.createElement("div");
    element.className = "placed-atom";
    element.textContent = atom;
    chamber.appendChild(element);
  });
}

function normalized(atoms) {
  return [...atoms].sort().join("");
}

function forge() {
  attempts += 1;
  document.querySelector("#attempts").textContent = attempts;
  const mission = missions[missionIndex];
  const success = normalized(chamberAtoms) === normalized(mission.atoms);
  const stamp = document.querySelector("#result-stamp");
  stamp.textContent = success ? "SUCCESS" : "REJECTED";
  stamp.classList.toggle("failure", !success);
  document.querySelector("#result-title").textContent = success ? "Compound synthesized" : "Reaction rejected";
  document.querySelector("#result-copy").textContent = success
    ? `${mission.formula} confirmed. The laboratory has cleared this compound for the next operation.`
    : "The atom count or composition does not match the target formula. Check the briefing and try again.";
  if (success) {
    score += Math.max(100, 300 - attempts * 10);
    document.querySelector("#score").textContent = String(score).padStart(3, "0");
  }
  document.querySelector("#next-btn").textContent =
    success && missionIndex === missions.length - 1 ? "View final report" : success ? "Next mission" : "Try again";
  dialog.showModal();
}

document.querySelectorAll(".atom").forEach((button) => {
  button.addEventListener("click", () => {
    chamberAtoms.push(button.dataset.atom);
    renderChamber();
  });
});

document.querySelector("#clear-btn").addEventListener("click", () => {
  chamberAtoms = [];
  renderChamber();
});

document.querySelector("#forge-btn").addEventListener("click", forge);
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !dialog.open) forge();
});

document.querySelector("#next-btn").addEventListener("click", () => {
  const success = document.querySelector("#result-stamp").textContent === "SUCCESS";
  dialog.close();
  if (success && missionIndex < missions.length - 1) {
    missionIndex += 1;
    renderMission();
  } else if (success) {
    document.querySelector("#mission-name").textContent = "Operations complete";
    document.querySelector("#mission-copy").textContent = `Final score: ${String(score).padStart(3, "0")}`;
  }
});

renderMission();
