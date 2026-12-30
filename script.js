const missions = [
  { name: "Synthesize water", compound: "Water", formula: "H₂O", atoms: ["H", "H", "O"], copy: "Start with a familiar compound, then compare its name with the atom counts.", lesson: "Water is a retained name. A prefix name is dihydrogen monoxide: di- means two H atoms and mono- means one O." },
  { name: "Forge carbon monoxide", compound: "Carbon monoxide", formula: "CO", atoms: ["C", "O"], copy: "Build a one-carbon, one-oxygen molecule.", lesson: "In carbon monoxide, mono- marks one oxygen. The second element changes from oxygen to oxide; mono- is usually omitted from the first element." },
  { name: "Forge carbon dioxide", compound: "Carbon dioxide", formula: "CO₂", atoms: ["C", "O", "O"], copy: "Keep one carbon and double the oxygen atoms.", lesson: "The subscript 2 becomes di- in dioxide. Oxygen changes to oxide in the second part of a binary molecular name." },
  { name: "Produce dinitrogen monoxide", compound: "Dinitrogen monoxide", formula: "N₂O", atoms: ["N", "N", "O"], copy: "Use two nitrogen atoms and one oxygen atom.", lesson: "Di- at the start means two nitrogen atoms; mono- marks one oxygen. The first element keeps its element name." },
  { name: "Produce nitrogen dioxide", compound: "Nitrogen dioxide", formula: "NO₂", atoms: ["N", "O", "O"], copy: "Use one nitrogen atom and two oxygen atoms.", lesson: "No prefix on the first element means one nitrogen. Di- marks two oxygen atoms, named as oxide." },
  { name: "Produce ammonia", compound: "Ammonia", formula: "NH₃", atoms: ["N", "H", "H", "H"], copy: "Combine one nitrogen atom with three hydrogens.", lesson: "Ammonia is a retained name. A count-based molecular name is nitrogen trihydride: tri- means three hydrogen atoms." },
  { name: "Create methane", compound: "Methane", formula: "CH₄", atoms: ["C", "H", "H", "H", "H"], copy: "Assemble one carbon atom with four hydrogens.", lesson: "Methane is the retained name for CH₄; carbon tetrahydride is a count-based name. Tetra- means four." },
  { name: "Synthesize hydrogen cyanide", compound: "Hydrogen cyanide", formula: "HCN", atoms: ["H", "C", "N"], copy: "Complete the final three-element synthesis.", lesson: "The molecular name is hydrogen cyanide. In water, HCN(aq) is traditionally called hydrocyanic acid." }
];

let missionIndex = 0;
let chamberAtoms = [];
let score = 0;
let attempts = 0;
let missionAttempts = 0;
let streak = 0;
let completedMissions = 0;

const chamber = document.querySelector("#chamber");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#result-dialog");

function renderMission() {
  const mission = missions[missionIndex];
  chamberAtoms = [];
  missionAttempts = 0;
  document.querySelector("#chamber-status").textContent = "0 atoms assembled";
  document.querySelector("#mission-name").textContent = mission.name;
  document.querySelector("#mission-copy").textContent = mission.copy;
  document.querySelector("#target-name").textContent = mission.compound;
  document.querySelector("#target").textContent = mission.formula;
  document.querySelector("#intel-number").textContent = String(missionIndex + 1).padStart(2, "0");
  document.querySelector("#intel-text").textContent = mission.lesson;
  document.querySelector("#progress-text").textContent = `${missionIndex + 1} / ${missions.length}`;
  document.querySelector("#progress-bar").style.width = `${((missionIndex + 1) / missions.length) * 100}%`;
  renderChamber();
}

function renderChamber() {
  chamber.querySelectorAll(".placed-atom").forEach((atom) => atom.remove());
  emptyState.hidden = chamberAtoms.length > 0;
  chamberAtoms.forEach((atom, index) => {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "placed-atom";
    element.textContent = atom;
    element.setAttribute("aria-label", `Remove atom ${atom} at position ${index + 1}`);
    element.title = "Remove atom";
    element.dataset.index = String(index);
    chamber.appendChild(element);
  });
  document.querySelector("#chamber-status").textContent =
    `${chamberAtoms.length} atom${chamberAtoms.length === 1 ? "" : "s"} assembled`;
}

function normalized(atoms) {
  return [...atoms].sort().join("");
}

function forge() {
  attempts += 1;
  missionAttempts += 1;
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
    completedMissions += 1;
    streak += 1;
    const earned = Math.max(100, 300 - ((missionAttempts - 1) * 50) + ((streak - 1) * 25));
    score += earned;
    document.querySelector("#score").textContent = String(score).padStart(3, "0");
  } else {
    streak = 0;
  }
  document.querySelector("#next-btn").textContent =
    success && missionIndex === missions.length - 1 ? "View final report" : success ? "Next mission" : "Try again";
  dialog.showModal();
}

document.querySelectorAll(".atom").forEach((button) => {
  button.addEventListener("click", () => {
    if (chamberAtoms.length >= 6) {
      document.querySelector("#chamber-status").textContent = "Chamber limit reached — remove an atom";
      return;
    }
    chamberAtoms.push(button.dataset.atom);
    renderChamber();
  });
});

chamber.addEventListener("click", (event) => {
  const atomButton = event.target.closest(".placed-atom");
  if (!atomButton) return;
  chamberAtoms.splice(Number(atomButton.dataset.index), 1);
  renderChamber();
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
  if (success && missionIndex === missions.length - 1) {
    if (document.querySelector("#next-btn").textContent === "Begin new operation") {
      dialog.close();
      missionIndex = 0;
      score = 0;
      attempts = 0;
      completedMissions = 0;
      streak = 0;
      document.querySelector("#score").textContent = "000";
      document.querySelector("#attempts").textContent = "0";
      renderMission();
      return;
    }

    document.querySelector("#mission-name").textContent = "Operations complete";
    document.querySelector("#mission-copy").textContent =
      `Final score: ${String(score).padStart(3, "0")} — ${completedMissions} compounds confirmed in ${attempts} attempts.`;
    document.querySelector("#target-name").textContent = "All compounds";
    document.querySelector("#target").textContent = "COMPLETE";
    document.querySelector("#progress-text").textContent = `${missions.length} / ${missions.length}`;
    document.querySelector("#progress-bar").style.width = "100%";
    document.querySelector("#chamber-status").textContent = "Laboratory work order complete";
    document.querySelector("#result-title").textContent = "Operations complete";
    document.querySelector("#result-copy").textContent =
      `${completedMissions} compounds confirmed. Final laboratory score: ${String(score).padStart(3, "0")}.`;
    document.querySelector("#next-btn").textContent = "Begin new operation";
    return;
  }

  dialog.close();
  if (success && missionIndex < missions.length - 1) {
    missionIndex += 1;
    renderMission();
  }
});

renderMission();
