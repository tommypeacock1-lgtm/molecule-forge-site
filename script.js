const foundationMissions = [
  { name: "Synthesize water", compound: "Water", formula: "H₂O", atoms: ["H", "H", "O"], copy: "Start with a familiar compound, then compare its name with the atom counts.", lesson: "Water is a retained name. A prefix name is dihydrogen monoxide: di- means two H atoms and mono- means one O." },
  { name: "Forge carbon monoxide", compound: "Carbon monoxide", formula: "CO", atoms: ["C", "O"], copy: "Build a one-carbon, one-oxygen molecule.", lesson: "In carbon monoxide, mono- marks one oxygen. The second element changes from oxygen to oxide; mono- is usually omitted from the first element." },
  { name: "Forge carbon dioxide", compound: "Carbon dioxide", formula: "CO₂", atoms: ["C", "O", "O"], copy: "Keep one carbon and double the oxygen atoms.", lesson: "The subscript 2 becomes di- in dioxide. Oxygen changes to oxide in the second part of a binary molecular name." },
  { name: "Produce dinitrogen monoxide", compound: "Dinitrogen monoxide", formula: "N₂O", atoms: ["N", "N", "O"], copy: "Use two nitrogen atoms and one oxygen atom.", lesson: "Di- at the start means two nitrogen atoms; mono- marks one oxygen. The first element keeps its element name." },
  { name: "Produce nitrogen dioxide", compound: "Nitrogen dioxide", formula: "NO₂", atoms: ["N", "O", "O"], copy: "Use one nitrogen atom and two oxygen atoms.", lesson: "No prefix on the first element means one nitrogen. Di- marks two oxygen atoms, named as oxide." },
  { name: "Produce ammonia", compound: "Ammonia", formula: "NH₃", atoms: ["N", "H", "H", "H"], copy: "Combine one nitrogen atom with three hydrogens.", lesson: "Ammonia is a retained name. A count-based molecular name is nitrogen trihydride: tri- means three hydrogen atoms." },
  { name: "Create methane", compound: "Methane", formula: "CH₄", atoms: ["C", "H", "H", "H", "H"], copy: "Assemble one carbon atom with four hydrogens.", lesson: "Methane is the retained name for CH₄; carbon tetrahydride is a count-based name. Tetra- means four." },
  { name: "Synthesize hydrogen cyanide", compound: "Hydrogen cyanide", formula: "HCN", atoms: ["H", "C", "N"], copy: "Complete the final three-element synthesis.", lesson: "The molecular name is hydrogen cyanide. In water, HCN(aq) is traditionally called hydrocyanic acid." }
];

const organicMissions = [
  { name: "Level 1 · First chain", compound: "Ethane", formula: "C₂H₆", structure: "CH₃–CH₃", options: ["Ethane", "Ethene", "Methane", "Propane"], answer: "Ethane", hints: ["Count the carbons in the connected chain.", "Two carbon atoms use the parent eth-; only single bonds use -ane."], lesson: "A straight chain of two carbon atoms is ethane. The suffix -ane identifies only single carbon–carbon bonds.", tier: "Starter" },
  { name: "Level 2 · Parent chain", compound: "Propane", formula: "C₃H₈", structure: "CH₃–CH₂–CH₃", options: ["Butane", "Propane", "Propene", "Ethane"], answer: "Propane", hints: ["Follow the continuous chain from end to end.", "Three carbons use prop-; all bonds are single."], lesson: "Three carbons use the parent prop-. A saturated acyclic chain ends in -ane.", tier: "Starter" },
  { name: "Level 3 · Four carbons", compound: "Butane", formula: "C₄H₁₀", structure: "CH₃–CH₂–CH₂–CH₃", options: ["Pentane", "2-methylpropane", "Butane", "But-1-ene"], answer: "Butane", hints: ["This is one unbranched chain, not a three-carbon chain with a branch.", "The longest continuous chain has four carbons: but-."], lesson: "Choose the longest continuous carbon chain as the parent. Four carbons use but-.", tier: "Starter" },
  { name: "Level 4 · First branch", compound: "2-Methylpropane", formula: "C₄H₁₀", structure: "       CH₃\n        |\nCH₃–CH–CH₃", options: ["Butane", "2-methylpropane", "2-methylbutane", "2,2-dimethylethane"], answer: "2-methylpropane", hints: ["Find the longest continuous path; the central carbon is part of a three-carbon parent.", "The leftover CH₃ is a methyl substituent on carbon 2."], lesson: "The longest parent is propane. Name a one-carbon branch methyl and give it the lowest possible locant: 2-methylpropane.", tier: "Starter" },
  { name: "Level 5 · Number the branch", compound: "2-Methylbutane", formula: "C₅H₁₂", structure: "       CH₃\n        |\nCH₃–CH–CH₂–CH₃", options: ["3-methylbutane", "2-methylbutane", "2-ethylpropane", "Pentane"], answer: "2-methylbutane", hints: ["The longest continuous chain contains four carbons.", "Number from the nearer end: the methyl branch is on carbon 2, not 3."], lesson: "Use the longest chain, then number it from the end that gives the substituent the lower locant.", tier: "Starter" },
  { name: "Level 6 · Repeated branches", compound: "2,2-Dimethylpropane", formula: "C₅H₁₂", structure: "        CH₃\n         |\nCH₃–C–CH₃\n         |\n        CH₃", options: ["2-methylbutane", "2,2-dimethylpropane", "2,3-dimethylpropane", "Pentane"], answer: "2,2-dimethylpropane", hints: ["The central carbon belongs to a three-carbon parent chain.", "There are two methyl groups on carbon 2; use the multiplicative prefix di-."], lesson: "Two identical substituents use di-. List both locants, separated by a comma: 2,2-dimethylpropane.", tier: "Starter" },
  { name: "Level 7 · Alphabetize", compound: "3-Ethyl-2-methylhexane", formula: "C₉H₂₀", structure: "          CH₂–CH₃\n             |\nCH₃–CH–CH–CH₂–CH₂–CH₃\n     |\n    CH₃", options: ["3-ethyl-2-methylhexane", "2-ethyl-3-methylhexane", "3-methyl-2-ethylhexane", "4-ethyl-5-methylhexane"], answer: "3-ethyl-2-methylhexane", hints: ["The longest continuous parent chain has six carbons.", "Number for the lowest locant set (2,3), then alphabetize substituent names: ethyl before methyl."], lesson: "When locant sets tie, compare them at the first point of difference. Alphabetize different substituents by name, ignoring di-, tri-, and other multiplicative prefixes.", tier: "Building" },
  { name: "Level 8 · Two of one branch", compound: "3,4-Dimethylhexane", formula: "C₈H₁₈", structure: "CH₃–CH₂–CH(CH₃)–CH(CH₃)–CH₂–CH₃", options: ["3,4-dimethylhexane", "2,3-dimethylhexane", "3-ethyl-4-methylpentane", "3,4-diethylbutane"], answer: "3,4-dimethylhexane", hints: ["The longest chain has six carbons.", "The two methyl substituents are on carbons 3 and 4 from either end."], lesson: "Identical substituents use di- and all locants are included. Choose the longest parent before naming branches.", tier: "Building" },
  { name: "Level 9 · Double bond at the end", compound: "But-1-ene", formula: "C₄H₈", structure: "CH₂=CH–CH₂–CH₃", options: ["Butane", "But-1-ene", "But-2-ene", "But-1-yne"], answer: "But-1-ene", hints: ["A double bond changes the ending to -ene.", "Number from the end nearest the double bond; it begins at carbon 1."], lesson: "For an alkene, the parent chain must include the C=C bond. Give that bond the lowest locant: but-1-ene.", tier: "Building" },
  { name: "Level 10 · Move the double bond", compound: "But-2-ene", formula: "C₄H₈", structure: "CH₃–CH=CH–CH₃", options: ["But-1-ene", "But-2-ene", "But-2-yne", "2-methylprop-1-ene"], answer: "But-2-ene", hints: ["The double bond is between the two middle carbons.", "Its lowest-numbered carbon is carbon 2, so the locant is 2."], lesson: "A molecular formula cannot distinguish these positional isomers. The displayed connectivity places the double bond at carbon 2.", tier: "Building" },
  { name: "Level 11 · Branch plus alkene", compound: "3-Methylbut-1-ene", formula: "C₅H₁₀", structure: "CH₂=CH–CH(CH₃)–CH₃", options: ["2-methylbut-3-ene", "3-methylbut-1-ene", "2-methylbut-1-ene", "Pent-1-ene"], answer: "3-methylbut-1-ene", hints: ["Choose a four-carbon parent containing the double bond.", "The double bond gets the lower locant before branch locants: 1-ene, with methyl at 3."], lesson: "Number an unsaturated parent to give the multiple bond the lowest locant, then locate substituents: 3-methylbut-1-ene.", tier: "Building" },
  { name: "Level 12 · Alkene branch locants", compound: "3-Methylpent-2-ene", formula: "C₆H₁₂", structure: "CH₃–CH=C(CH₃)–CH₂–CH₃", options: ["3-methylpent-2-ene", "3-methylpent-3-ene", "2-ethylbut-2-ene", "2-methylpent-3-ene"], answer: "3-methylpent-2-ene", hints: ["The longest chain containing the double bond has five carbons.", "Number to put the double bond at 2; the methyl branch is then at 3."], lesson: "Select the longest chain containing the double bond. Its locant takes priority when choosing the numbering direction.", tier: "Building" },
  { name: "Level 13 · Triple bond", compound: "Pent-2-yne", formula: "C₅H₈", structure: "CH₃–C≡C–CH₂–CH₃", options: ["Pent-2-ene", "Pent-3-yne", "Pent-2-yne", "Pentan-2-one"], answer: "Pent-2-yne", hints: ["A triple bond uses the suffix -yne.", "The five-carbon chain is numbered from the end nearest the triple bond; it starts at 2."], lesson: "Alkynes use -yne. Number the parent chain so the C≡C bond gets its lowest locant: pent-2-yne.", tier: "Building" },
  { name: "Level 14 · Tie-break the alkyne", compound: "2-Methylhex-3-yne", formula: "C₇H₁₂", structure: "CH₃–CH₂–C≡C–CH(CH₃)–CH₃", options: ["5-methylhex-3-yne", "2-methylhex-3-yne", "2-methylhex-4-yne", "3-ethylpent-2-yne"], answer: "2-methylhex-3-yne", hints: ["The parent has six carbons and the triple bond is at 3 whichever end you count from.", "Break the tie with the substituent locant: number from the end that puts methyl at 2."], lesson: "If multiple-bond locants tie, choose the numbering that gives substituents the lowest locants. The suffix is written hex-3-yne.", tier: "Intermediate" },
  { name: "Level 15 · Close the ring", compound: "Cyclohexane", formula: "C₆H₁₂", structure: "Six-membered ring: (–CH₂–)₆\nEach carbon is bonded to its two ring neighbors.", options: ["Hexane", "Cyclohexane", "Cyclohexene", "Methylcyclopentane"], answer: "Cyclohexane", hints: ["Count the six carbon atoms, then notice that the chain closes back on itself.", "A saturated ring uses cyclo- plus the six-carbon parent name."], lesson: "A ring is named with cyclo-. This is a saturated six-carbon ring, not an open hexane chain or an alkene.", tier: "Intermediate" },
  { name: "Level 16 · Ring substituent", compound: "Methylcyclohexane", formula: "C₇H₁₄", structure: "Cyclohexane ring with one –CH₃ attached to a ring carbon.", options: ["Ethylcyclopentane", "Methylcyclohexane", "1-methylhexane", "Dimethylcyclopentane"], answer: "Methylcyclohexane", hints: ["The ring has six carbons; the attached group has one.", "The ring is the parent because it has at least as many carbons as the substituent chain."], lesson: "When a ring has at least as many carbons as an attached acyclic chain, the ring is the parent. A monosubstituted ring needs no locant.", tier: "Intermediate" },
  { name: "Level 17 · Aromatic locants", compound: "1,3-Dimethylbenzene", formula: "C₈H₁₀", structure: "Benzene ring; –CH₃ groups attached at ring carbons 1 and 3.\n(positions separated by one ring carbon)", options: ["1,2-dimethylbenzene", "1,3-dimethylbenzene", "1,4-dimethylbenzene", "Ethylbenzene"], answer: "1,3-dimethylbenzene", hints: ["The parent ring is benzene and it has two identical methyl substituents.", "Number the ring to give the substituents the lowest set: 1,3."], lesson: "Use benzene as the parent and number around the ring for the lowest locant set. The 1,3 arrangement is also called meta.", tier: "Intermediate" },
  { name: "Level 18 · Alcohol locant", compound: "Butan-2-ol", formula: "C₄H₁₀O", structure: "CH₃–CH(OH)–CH₂–CH₃", options: ["Butan-1-ol", "Butan-2-ol", "Butanal", "Butan-2-one"], answer: "Butan-2-ol", hints: ["The longest chain containing the OH group has four carbons.", "Alcohols take the suffix -ol; number the OH-bearing carbon as low as possible."], lesson: "The alcohol suffix -ol identifies the principal group. Give its carbon the lowest locant: butan-2-ol.", tier: "Intermediate" },
  { name: "Level 19 · Aldehyde ending", compound: "Butanal", formula: "C₄H₈O", structure: "CH₃–CH₂–CH₂–C(=O)H\nterminal –CHO group", options: ["Butan-1-ol", "Butanal", "Butanone", "Butanoic acid"], answer: "Butanal", hints: ["The carbonyl carbon is at the end of the chain and bonded to H.", "A terminal aldehyde uses the suffix -al; its carbon is carbon 1."], lesson: "A terminal –CHO group is an aldehyde. Its carbon is part of the parent chain and the suffix is -al.", tier: "Intermediate" },
  { name: "Level 20 · Ketone ending", compound: "Pentan-2-one", formula: "C₅H₁₀O", structure: "CH₃–C(=O)–CH₂–CH₂–CH₃", options: ["Pentan-2-one", "Pentanal", "Pentan-3-one", "Pentan-2-ol"], answer: "Pentan-2-one", hints: ["The carbonyl carbon is inside a five-carbon chain, not at an end.", "A ketone uses -one; number from the end nearest the C=O."], lesson: "An internal carbonyl is a ketone. The five-carbon parent and carbonyl locant give pentan-2-one.", tier: "Intermediate" },
  { name: "Level 21 · Carboxylic acid", compound: "Butanoic acid", formula: "C₄H₈O₂", structure: "CH₃–CH₂–CH₂–C(=O)OH", options: ["Butanal", "Butan-1-ol", "Butanoic acid", "Butanone"], answer: "Butanoic acid", hints: ["Look for the –C(=O)OH group at the end.", "Carboxylic acids use the suffix -oic acid; the carbonyl carbon counts in the parent."], lesson: "The carboxyl carbon is carbon 1 and is included in the parent chain. The principal suffix is -oic acid.", tier: "Intermediate" },
  { name: "Level 22 · Ester orientation", compound: "Methyl propanoate", formula: "C₄H₈O₂", structure: "CH₃–CH₂–C(=O)–O–CH₃\nacid-derived side      alcohol-derived side", options: ["Ethyl ethanoate", "Methyl propanoate", "Methyl butanoate", "Propyl methanoate"], answer: "Methyl propanoate", hints: ["Split at the single-bond oxygen: identify the alkyl group attached to O and the carbonyl-containing part.", "The O-side is methyl; the three-carbon acid-derived part is propanoate."], lesson: "Name the alkyl group bonded to the single-bond oxygen first, then the carboxylate part: methyl propanoate.", tier: "Advanced" },
  { name: "Level 23 · Principal group wins", compound: "3-Hydroxybutanoic acid", formula: "C₄H₈O₃", structure: "HOOC–CH₂–CH(OH)–CH₃", options: ["2-hydroxybutanoic acid", "3-hydroxybutanoic acid", "3-oxobutanoic acid", "Butane-1,3-diol"], answer: "3-hydroxybutanoic acid", hints: ["The carboxylic acid has higher suffix priority than the alcohol.", "Number from the carboxyl carbon (C1); the additional OH is a hydroxy substituent at C3."], lesson: "Carboxylic acid takes the suffix and defines carbon 1. A lower-priority alcohol is named as the prefix hydroxy-.", tier: "Advanced" },
  { name: "Level 24 · Two prefix groups", compound: "2-Amino-4-hydroxybutanoic acid", formula: "C₄H₉NO₃", structure: "HOOC–CH(NH₂)–CH₂–CH₂OH", options: ["2-amino-4-hydroxybutanoic acid", "4-amino-2-hydroxybutanoic acid", "2-hydroxy-4-aminobutanoic acid", "2-aminobutan-4-ol"], answer: "2-amino-4-hydroxybutanoic acid", hints: ["The acid is the suffix and fixes carbon 1; number the chain from its carbonyl carbon.", "The substituents are amino at C2 and hydroxy at C4; list prefixes alphabetically."], lesson: "The acid outranks the alcohol and amine as the suffix. Name the other groups as prefixes in alphabetical order: amino before hydroxy.", tier: "Advanced" },
  { name: "Level 25 · E/Z geometry", compound: "(E)-But-2-ene", formula: "C₄H₈", structure: "CH₃       H\n  \\       /\n   C ═ C\n  /       \\\n H        CH₃\n(two higher-priority CH₃ groups opposite)", options: ["(Z)-but-2-ene", "(E)-but-2-ene", "But-1-ene", "(E)-pent-2-ene"], answer: "(E)-but-2-ene", hints: ["Each double-bond carbon has H and CH₃; compare the higher-priority groups on opposite sides.", "Opposite high-priority groups are E (entgegen); the double bond is at carbon 2."], lesson: "A C=C bond restricts rotation. E/Z describes whether the higher-priority substituents are on opposite (E) or same (Z) sides.", tier: "Expert" },
  { name: "Level 26 · R/S configuration", compound: "(2R)-Butan-2-ol", formula: "C₄H₁₀O", structure: "                 OH\n                  ▲ solid wedge (toward)\nCH₃ ───────── C* ───────── CH₂CH₃\n                  ▽ dashed wedge (away): H\n\nAt C2: priorities OH > CH₂CH₃ > CH₃ > H.", options: ["(2R)-butan-2-ol", "(2S)-butan-2-ol", "Butan-1-ol", "Butan-2-one"], answer: "(2R)-butan-2-ol", hints: ["The OH-bearing carbon is attached to four different groups; apply CIP priority rules.", "With lowest-priority H pointing away, priorities 1→2→3 run clockwise: R."], lesson: "R/S requires a stereochemical drawing, not just a condensed formula. CIP order here is OH > ethyl > methyl > H; with H dashed away, clockwise is R.", tier: "Expert" },
  { name: "Level 27 · Chiral amino acid", compound: "(2S)-2-Aminobutanoic acid", formula: "C₄H₉NO₂", structure: "       NH₂\n        ▲ solid wedge (toward)\nHOOC ─ C* ─ CH₂CH₃\n        ▽ dashed wedge (away): H\n\nAt C2: priorities NH₂ > COOH > CH₂CH₃ > H.", options: ["(2R)-2-aminobutanoic acid", "(2S)-2-aminobutanoic acid", "2-aminobutanoic acid", "(2S)-2-aminobutan-1-ol"], answer: "(2S)-2-aminobutanoic acid", hints: ["The carboxyl group is the principal characteristic group; the stereocenter is carbon 2.", "CIP order is NH₂ > COOH > ethyl > H. Lowest-priority H is dashed away; the shown order is counterclockwise (S)."], lesson: "The carboxyl group is the suffix, amino is a prefix, and the stereodescriptor precedes the name. The wedge/dash drawing makes this specific enantiomer unambiguous.", tier: "Expert" },
  { name: "Level 28 · Functional-group priority", compound: "2-Hydroxy-3-oxobutanoic acid", formula: "C₄H₆O₄", structure: "HOOC–CH(OH)–C(=O)–CH₃", options: ["2-hydroxy-3-oxobutanoic acid", "2-oxo-3-hydroxybutanoic acid", "3-hydroxy-2-oxobutanoic acid", "2-hydroxybut-3-enoic acid"], answer: "2-hydroxy-3-oxobutanoic acid", hints: ["The carboxylic acid outranks both alcohol and ketone as the suffix.", "The acid carbon is C1; OH is hydroxy at C2 and the other carbonyl is oxo at C3. Alphabetize prefixes."], lesson: "One molecule can contain several characteristic groups: carboxylic acid is the suffix, while OH and the ketone carbonyl become hydroxy and oxo prefixes.", tier: "Expert" },
  { name: "Level 29 · Expert synthesis", compound: "(2S)-2-Amino-4-hydroxybutanoic acid", formula: "C₄H₉NO₃", structure: "          NH₂\n           ▲ solid wedge (toward)\nHOOC ─── C* ─── CH₂–CH₂OH\n           ▽ dashed wedge (away): H\n\nAt C2: priorities NH₂ > COOH > CH₂CH₂OH > H.", options: ["(2R)-2-amino-4-hydroxybutanoic acid", "(2S)-2-amino-4-hydroxybutanoic acid", "(2S)-4-amino-2-hydroxybutanoic acid", "2-amino-4-hydroxybutan-1-ol"], answer: "(2S)-2-amino-4-hydroxybutanoic acid", hints: ["The longest chain includes the carboxyl carbon; choose its suffix by functional-group priority.", "Carboxylic acid is the suffix; amino (C2) and hydroxy (C4) are alphabetical prefixes. Use the wedge/dash and listed CIP priorities for 2S."], lesson: "Final challenge: identify the acid suffix, number both prefixes from the carboxyl carbon, alphabetize amino before hydroxy, and use the explicit wedge/dash plus CIP order to assign (2S).", tier: "Expert" }
];

const organicSmiles = [
  "CC", "CCC", "CCCC", "CC(C)C", "CC(C)CC", "CC(C)(C)C",
  "CC(C)C(CC)CCC", "CCC(C)C(C)CC", "C=CCC", "CC=CC",
  "C=CC(C)C", "CC=C(C)CC", "CC#CCC", "CC(C)C#CCC",
  "C1CCCCC1", "CC1CCCCC1", "Cc1cc(C)ccc1", "CC(O)CC",
  "CCCC=O", "CC(=O)CCC", "CCCC(=O)O", "CCC(=O)OC",
  "CC(O)CC(=O)O", "O=C(O)C(N)CCO", "C/C=C/C", "CC(O)CC",
  "CCC(N)C(=O)O", "O=C(O)C(O)C(=O)C", "O=C(O)C(N)CCO"
];
organicMissions.forEach((mission, index) => {
  mission.smiles = organicSmiles[index];
});
organicMissions[24].stereo = { doubleBond: [1, 2], config: "E" };
organicMissions[25].stereo = { atom: 1, config: "R", priorities: [2, 3, 0, "H"], solid: 2 };
organicMissions[26].stereo = { atom: 2, config: "S", priorities: [3, 4, 1, "H"], solid: 3 };
organicMissions[28].stereo = { atom: 3, config: "S", priorities: [4, 1, 5, "H"], solid: 4 };

let activeCampaign = "foundations";
let missions = foundationMissions;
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
const structureDisplay = document.querySelector("#structure-display");
const nameOptions = document.querySelector("#name-options");
const nameOptionsList = document.querySelector("#name-options-list");

function renderMission() {
  const mission = missions[missionIndex];
  const organic = activeCampaign === "organic";
  chamberAtoms = [];
  missionAttempts = 0;
  document.body.classList.toggle("organic-mode", organic);
  document.querySelector("#mission-name").textContent = mission.name;
  document.querySelector("#mission-copy").textContent = mission.copy;
  document.querySelector("#target-label").textContent = organic ? `Name this structure · ${mission.tier}` : "Target compound";
  document.querySelector("#target-name").textContent = organic ? "Choose the IUPAC name" : mission.compound;
  document.querySelector("#target").textContent = mission.formula;
  document.querySelector("#intel-number").textContent = String(missionIndex + 1).padStart(2, "0");
  document.querySelector("#intel-text").textContent = mission.lesson;
  document.querySelector("#progress-text").textContent = `${missionIndex + 1} / ${missions.length}`;
  document.querySelector("#progress-bar").style.width = `${((missionIndex + 1) / missions.length) * 100}%`;
  document.querySelector("#molecule-canvas").hidden = !organic;
  structureDisplay.hidden = !organic;
  structureDisplay.textContent = organic ? mission.structure : "";
  nameOptions.hidden = !organic;
  document.querySelector("#molecule-controls").hidden = !organic;
  nameOptionsList.replaceChildren();
  if (organic) {
    mission.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "name-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "organic-answer";
      input.value = String(index);
      input.id = `organic-answer-${index}`;
      const text = document.createElement("span");
      text.textContent = option;
      label.append(input, text);
      nameOptionsList.append(label);
    });
    window.moleculeViewer.render(mission.smiles, mission.stereo, mission.structure);
    document.querySelector("#forge-btn span").textContent = "Check nomenclature";
  } else {
    document.querySelector("#forge-btn span").textContent = "Initiate synthesis";
  }
  renderChamber();
}

function renderChamber() {
  chamber.querySelectorAll(".placed-atom").forEach((atom) => atom.remove());
  emptyState.hidden = activeCampaign === "organic" || chamberAtoms.length > 0;
  document.querySelector("#chamber-status").textContent = activeCampaign === "organic"
    ? "Read the structure, then choose its systematic name"
    : `${chamberAtoms.length} atom${chamberAtoms.length === 1 ? "" : "s"} assembled`;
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
}

function normalized(atoms) {
  return [...atoms].sort().join("");
}

function forge() {
  const mission = missions[missionIndex];
  let success;
  if (activeCampaign === "organic") {
    const selected = document.querySelector('input[name="organic-answer"]:checked');
    if (!selected) {
      document.querySelector("#chamber-status").textContent = "Choose a name before checking your answer";
      nameOptions.querySelector("input").focus();
      return;
    }
    success = mission.options[Number(selected.value)].toLowerCase() === mission.answer.toLowerCase();
  } else {
    success = normalized(chamberAtoms) === normalized(mission.atoms);
  }
  attempts += 1;
  missionAttempts += 1;
  document.querySelector("#attempts").textContent = attempts;
  const stamp = document.querySelector("#result-stamp");
  stamp.textContent = success ? "SUCCESS" : "REJECTED";
  stamp.classList.toggle("failure", !success);
  document.querySelector("#result-title").textContent = activeCampaign === "organic"
    ? success ? "Name confirmed" : "Not quite — study the structure"
    : success ? "Compound synthesized" : "Reaction rejected";
  const hint = activeCampaign === "organic" && !success
    ? mission.hints[Math.min(missionAttempts - 1, mission.hints.length - 1)]
    : "";
  document.querySelector("#result-copy").textContent = success
    ? activeCampaign === "organic"
      ? `${mission.answer} is correct. ${mission.lesson}`
      : `${mission.formula} confirmed. The laboratory has cleared this compound for the next operation.`
    : activeCampaign === "organic"
      ? `${hint} Try another name, then apply the rule to the whole structure.`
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
    success && missionIndex === missions.length - 1 ? "View final report" : success ? "Next challenge" : "Try again";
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

document.querySelectorAll(".campaign-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeCampaign = button.dataset.campaign;
    missions = activeCampaign === "organic" ? organicMissions : foundationMissions;
    missionIndex = 0;
    chamberAtoms = [];
    score = 0;
    attempts = 0;
    missionAttempts = 0;
    streak = 0;
    completedMissions = 0;
    document.querySelector("#score").textContent = "000";
    document.querySelector("#attempts").textContent = "0";
    document.querySelectorAll(".campaign-button").forEach((campaignButton) => {
      const selected = campaignButton === button;
      campaignButton.classList.toggle("active", selected);
      campaignButton.setAttribute("aria-pressed", String(selected));
    });
    if (dialog.open) dialog.close();
    renderMission();
  });
});

renderMission();
