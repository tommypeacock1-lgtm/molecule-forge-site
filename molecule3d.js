(() => {
  const elementColors = {
    C: ["#4c5139", "#f2ecd8"],
    H: ["#efeada", "#171a12"],
    O: ["#9a4d31", "#fff4e8"],
    N: ["#52779c", "#ffffff"],
    S: ["#c2a145", "#171a12"],
    P: ["#826348", "#ffffff"],
    F: ["#6c985b", "#ffffff"],
    Cl: ["#6c985b", "#ffffff"]
  };

  const singleBondLength = 1.45;
  const twoLetterElements = new Set(["Cl", "Br", "Na", "Mg", "Ca", "Fe", "Zn"]);
  const vector = (x, y, z) => ({ x, y, z });
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

  function parseSmiles(smiles) {
    const atoms = [];
    const bonds = [];
    const branches = [];
    const rings = new Map();
    let current = -1;
    let pendingOrder = 1;

    function connect(nextIndex, order) {
      if (current >= 0) {
        const aromatic = atoms[current].aromatic && atoms[nextIndex].aromatic && order === 1;
        bonds.push({ a: current, b: nextIndex, order: aromatic ? 1.5 : order });
      }
    }

    for (let i = 0; i < smiles.length; i += 1) {
      const char = smiles[i];
      if (char === "(") {
        branches.push(current);
      } else if (char === ")") {
        current = branches.pop();
      } else if (char === "=" || char === "#" || char === "/" || char === "\\" || char === "-") {
        pendingOrder = char === "=" ? 2 : char === "#" ? 3 : 1;
      } else if (/\d/.test(char)) {
        if (rings.has(char)) {
          const ring = rings.get(char);
          const aromatic = atoms[ring.atom].aromatic && atoms[current].aromatic && pendingOrder === 1;
          bonds.push({ a: ring.atom, b: current, order: aromatic ? 1.5 : pendingOrder });
          rings.delete(char);
        } else {
          rings.set(char, { atom: current, order: pendingOrder });
        }
        pendingOrder = 1;
      } else if (/[A-Z]/.test(char) || /[cnops]/.test(char)) {
        const aromatic = /[cnops]/.test(char);
        const pair = char + (smiles[i + 1] || "");
        const hasTwoLetterSymbol = !aromatic && twoLetterElements.has(pair);
        const symbol = aromatic ? char.toUpperCase() : hasTwoLetterSymbol ? smiles[i] + smiles[++i] : char;
        const index = atoms.length;
        atoms.push({ element: symbol, aromatic, position: vector(0, 0, 0), neighbors: [] });
        connect(index, pendingOrder);
        current = index;
        pendingOrder = 1;
      } else {
        throw new Error(`Unsupported structural notation at "${char}" in ${smiles}`);
      }
    }

    if (branches.length || rings.size || atoms.length === 0) {
      throw new Error(`Incomplete structural notation: ${smiles}`);
    }

    bonds.forEach((bond) => {
      atoms[bond.a].neighbors.push(bond.b);
      atoms[bond.b].neighbors.push(bond.a);
    });

    return { atoms, bonds, ringBondCount: bonds.length - atoms.length + 1 };
  }

  function expandHydrogens(model) {
    const initialAtomCount = model.atoms.length;
    const targetValence = { C: 4, N: 3, O: 2, S: 2, P: 3, F: 1, Cl: 1 };
    for (let i = 0; i < initialAtomCount; i += 1) {
      const atom = model.atoms[i];
      const usedValence = model.bonds
        .filter((bond) => bond.a === i || bond.b === i)
        .reduce((sum, bond) => sum + bond.order, 0);
      const hydrogenCount = Math.max(0, Math.round((targetValence[atom.element] || 0) - usedValence));
      for (let j = 0; j < hydrogenCount; j += 1) {
        const hydrogenIndex = model.atoms.length;
        model.atoms.push({ element: "H", aromatic: false, position: vector(0, 0, 0), neighbors: [i] });
        atom.neighbors.push(hydrogenIndex);
        model.bonds.push({ a: i, b: hydrogenIndex, order: 1 });
      }
    }
    model.heavyAtomCount = initialAtomCount;
    return model;
  }

  function ensureConnected(model) {
    const visited = new Set([0]);
    const targetValence = { C: 4, H: 1, N: 3, O: 2, S: 2, P: 3, F: 1, Cl: 1 };
    const queue = [0];
    while (queue.length) {
      const atom = model.atoms[queue.shift()];
      atom.neighbors.forEach((neighbor) => {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      });
    }
    const invalidValences = model.atoms.flatMap((atom, index) => {
      const valence = model.bonds
        .filter((bond) => bond.a === index || bond.b === index)
        .reduce((sum, bond) => sum + bond.order, 0);
      return atom.neighbors.length > 0 && valence <= (targetValence[atom.element] || 0) + 0.01
        ? []
        : [`${atom.element}${index}=${valence}`];
    });
    if (visited.size !== model.atoms.length || model.ringBondCount < 0 || invalidValences.length) {
      throw new Error(`Invalid molecular graph: connected ${visited.size}/${model.atoms.length}; valences ${invalidValences.join(", ") || "valid"}.`);
    }
    return model;
  }

  function embed(model) {
    const count = model.atoms.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = Math.max(1.7, Math.cbrt(count) * 1.55);
    model.atoms.forEach((atom, index) => {
      const y = 1 - (2 * (index + 0.5)) / count;
      const radial = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = goldenAngle * index;
      atom.position = vector(
        Math.cos(angle) * radial * radius,
        y * radius,
        Math.sin(angle) * radial * radius
      );
    });

    const bonded = new Set(model.bonds.map((bond) => `${Math.min(bond.a, bond.b)}:${Math.max(bond.a, bond.b)}`));
    const bondLength = (order) => order === 3 ? 1.2 : order === 2 ? 1.34 : order === 1.5 ? 1.4 : singleBondLength;

    for (let iteration = 0; iteration < 210; iteration += 1) {
      const forces = model.atoms.map(() => vector(0, 0, 0));
      model.bonds.forEach((bond) => {
        const a = model.atoms[bond.a].position;
        const b = model.atoms[bond.b].position;
        const length = distance(a, b) || 0.001;
        const delta = ((length - bondLength(bond.order)) * 0.055) / length;
        const force = vector((b.x - a.x) * delta, (b.y - a.y) * delta, (b.z - a.z) * delta);
        forces[bond.a].x += force.x;
        forces[bond.a].y += force.y;
        forces[bond.a].z += force.z;
        forces[bond.b].x -= force.x;
        forces[bond.b].y -= force.y;
        forces[bond.b].z -= force.z;
      });

      for (let a = 0; a < count; a += 1) {
        for (let b = a + 1; b < count; b += 1) {
          if (bonded.has(`${a}:${b}`)) continue;
          const pointA = model.atoms[a].position;
          const pointB = model.atoms[b].position;
          const length = distance(pointA, pointB) || 0.001;
          const minimum = model.atoms[a].element === "H" || model.atoms[b].element === "H" ? 1.35 : 2.05;
          if (length < minimum) {
            const strength = ((minimum - length) * 0.035) / length;
            const fx = (pointB.x - pointA.x) * strength;
            const fy = (pointB.y - pointA.y) * strength;
            const fz = (pointB.z - pointA.z) * strength;
            forces[a].x -= fx;
            forces[a].y -= fy;
            forces[a].z -= fz;
            forces[b].x += fx;
            forces[b].y += fy;
            forces[b].z += fz;
          }
        }
      }

      model.atoms.forEach((atom, index) => {
        atom.position.x += forces[index].x;
        atom.position.y += forces[index].y;
        atom.position.z += forces[index].z;
      });
    }
  }

  function determinant(a, b, c) {
    return a.x * (b.y * c.z - b.z * c.y)
      - a.y * (b.x * c.z - b.z * c.x)
      + a.z * (b.x * c.y - b.y * c.x);
  }

  function setStereochemistry(model, stereo) {
    if (!stereo) return;
    if (stereo.config && Number.isInteger(stereo.atom) && Array.isArray(stereo.priorities)) {
      const center = model.atoms[stereo.atom];
      const fourth = stereo.priorities[3] === "H"
        ? center.neighbors.find((index) => model.atoms[index].element === "H")
        : stereo.priorities[3];
      const indices = [stereo.priorities[0], stereo.priorities[1], stereo.priorities[2], fourth];
      if (!center || indices.some((index) => !Number.isInteger(index))) {
        throw new Error("The stereocenter is missing a bonded substituent.");
      }
      const points = indices.map((index) => model.atoms[index].position);
      const a = vector(points[0].x - points[3].x, points[0].y - points[3].y, points[0].z - points[3].z);
      const b = vector(points[1].x - points[3].x, points[1].y - points[3].y, points[1].z - points[3].z);
      const c = vector(points[2].x - points[3].x, points[2].y - points[3].y, points[2].z - points[3].z);
      const sign = determinant(a, b, c);
      const shouldBeNegative = stereo.config === "R";
      if ((shouldBeNegative && sign > 0) || (!shouldBeNegative && sign < 0)) {
        model.atoms.forEach((atom) => { atom.position.x *= -1; });
      }
      const solidNeighbor = stereo.solid;
      const dashedNeighbor = fourth;
      model.bonds.forEach((bond) => {
        if ((bond.a === stereo.atom && bond.b === solidNeighbor) || (bond.b === stereo.atom && bond.a === solidNeighbor)) {
          bond.stereoStyle = "wedge";
        }
        if ((bond.a === stereo.atom && bond.b === dashedNeighbor) || (bond.b === stereo.atom && bond.a === dashedNeighbor)) {
          bond.stereoStyle = "hash";
        }
      });
    }
  }

  function orientDoubleBond(model, stereo) {
    if (!stereo || !Array.isArray(stereo.doubleBond)) return;
    const [leftIndex, rightIndex] = stereo.doubleBond;
    const left = model.atoms[leftIndex];
    const right = model.atoms[rightIndex];
    if (!left || !right) throw new Error("The alkene geometry references a missing carbon.");
    const leftSubstituents = left.neighbors.filter((index) => index !== rightIndex);
    const rightSubstituents = right.neighbors.filter((index) => index !== leftIndex);
    const leftCarbon = leftSubstituents.find((index) => model.atoms[index].element !== "H");
    const rightCarbon = rightSubstituents.find((index) => model.atoms[index].element !== "H");
    const leftHydrogen = leftSubstituents.find((index) => model.atoms[index].element === "H");
    const rightHydrogen = rightSubstituents.find((index) => model.atoms[index].element === "H");
    if ([leftCarbon, rightCarbon, leftHydrogen, rightHydrogen].some((index) => !Number.isInteger(index))) {
      throw new Error("The alkene geometry needs two different substituents at each end.");
    }
    left.position = vector(-0.67, 0, 0);
    right.position = vector(0.67, 0, 0);
    const higherSide = stereo.config === "E" ? -1 : 1;
    model.atoms[leftCarbon].position = vector(-1.67, higherSide, 0);
    model.atoms[leftHydrogen].position = vector(-1.67, -higherSide, 0);
    model.atoms[rightCarbon].position = vector(1.67, -higherSide, 0);
    model.atoms[rightHydrogen].position = vector(1.67, higherSide, 0);
  }

  class MoleculeViewer {
    constructor(canvas, fallback, controls, resetButton) {
      this.canvas = canvas;
      this.fallback = fallback;
      this.controls = controls;
      this.context = canvas.getContext("2d");
      this.yaw = -0.45;
      this.pitch = 0.3;
      this.zoom = 1;
      this.model = null;
      this.drag = null;
      this.resetButton = resetButton;
      if (!this.context) {
        fallback.hidden = false;
        return;
      }
      canvas.hidden = false;
      canvas.style.touchAction = "none";
      controls.hidden = false;
      this.bindControls();
      window.addEventListener("resize", () => this.draw());
    }

    bindControls() {
      this.canvas.addEventListener("pointerdown", (event) => {
        this.drag = { x: event.clientX, y: event.clientY };
        this.canvas.setPointerCapture(event.pointerId);
      });
      this.canvas.addEventListener("pointermove", (event) => {
        if (!this.drag) return;
        this.yaw += (event.clientX - this.drag.x) * 0.012;
        this.pitch = Math.max(-1.35, Math.min(1.35, this.pitch + (event.clientY - this.drag.y) * 0.012));
        this.drag = { x: event.clientX, y: event.clientY };
        this.draw();
      });
      this.canvas.addEventListener("pointerup", () => { this.drag = null; });
      this.canvas.addEventListener("pointercancel", () => { this.drag = null; });
      this.canvas.addEventListener("wheel", (event) => {
        event.preventDefault();
        this.zoom = Math.max(0.65, Math.min(2, this.zoom - event.deltaY * 0.001));
        this.draw();
      }, { passive: false });
      this.canvas.addEventListener("keydown", (event) => {
        const rotations = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] };
        if (rotations[event.key]) {
          event.preventDefault();
          this.yaw += rotations[event.key][0];
          this.pitch = Math.max(-1.35, Math.min(1.35, this.pitch + rotations[event.key][1]));
          this.draw();
        } else if (event.key.toLowerCase() === "r") {
          this.reset();
        }
      });
      this.resetButton.addEventListener("click", () => this.reset());
    }

    reset() {
      this.yaw = -0.45;
      this.pitch = 0.3;
      this.zoom = 1;
      this.draw();
      this.canvas.focus();
    }

    render(smiles, stereo, description) {
      if (!this.context) {
        this.fallback.textContent = description;
        this.fallback.hidden = false;
        this.canvas.hidden = true;
        this.controls.hidden = true;
        return false;
      }
      try {
        this.model = ensureConnected(expandHydrogens(parseSmiles(smiles)));
        embed(this.model);
        this.model.ringBondCount = this.model.bonds.length - this.model.atoms.length + 1;
        orientDoubleBond(this.model, stereo);
        if (stereo && stereo.config) setStereochemistry(this.model, stereo);
        this.fallback.hidden = true;
        this.canvas.hidden = false;
        this.controls.hidden = false;
        this.canvas.setAttribute("aria-label", `Rotatable three-dimensional model. ${description}. All atoms are explicitly shown and connected by bonds.`);
        this.model.stereoLabel = stereo && stereo.config ? stereo.config : stereo && stereo.doubleBond ? stereo.config : "";
        this.draw();
        return true;
      } catch (error) {
        this.lastError = error.message;
        console.error("Could not build the 3D molecule model.", error);
        this.canvas.hidden = true;
        this.controls.hidden = true;
        this.fallback.hidden = false;
        return false;
      }
    }

    drawWedge(context, a, b, color, style) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.hypot(dx, dy) || 1;
      const px = -dy / length;
      const py = dx / length;
      if (style === "wedge") {
        context.beginPath();
        context.moveTo(a.x + px * 1.5, a.y + py * 1.5);
        context.lineTo(b.x + px * 7, b.y + py * 7);
        context.lineTo(b.x - px * 7, b.y - py * 7);
        context.lineTo(a.x - px * 1.5, a.y - py * 1.5);
        context.closePath();
        context.fillStyle = color;
        context.fill();
      } else {
        context.strokeStyle = color;
        context.lineWidth = 1.5;
        for (let step = 1; step <= 7; step += 1) {
          const t = step / 8;
          const half = t * 5;
          const cx = a.x + dx * t;
          const cy = a.y + dy * t;
          context.beginPath();
          context.moveTo(cx - px * half, cy - py * half);
          context.lineTo(cx + px * half, cy + py * half);
          context.stroke();
        }
      }
    }

    draw() {
      if (!this.model || this.canvas.hidden || !this.context) return;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(rect.width * ratio);
      this.canvas.height = Math.round(rect.height * ratio);
      const context = this.context;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, rect.width, rect.height);

      const cosYaw = Math.cos(this.yaw);
      const sinYaw = Math.sin(this.yaw);
      const cosPitch = Math.cos(this.pitch);
      const sinPitch = Math.sin(this.pitch);
      const rotated = this.model.atoms.map((atom) => {
        const x = atom.position.x * cosYaw - atom.position.z * sinYaw;
        const z = atom.position.x * sinYaw + atom.position.z * cosYaw;
        return { atom, x, y: atom.position.y * cosPitch - z * sinPitch, z: atom.position.y * sinPitch + z * cosPitch };
      });
      const extent = Math.max(...rotated.map((point) => Math.hypot(point.x, point.y, point.z)), 1.2);
      const scale = (Math.min(rect.width, rect.height) * 0.42 * this.zoom) / extent;
      const focalLength = 24;
      const points = rotated.map((point) => {
        const perspective = focalLength / (focalLength + point.z);
        return {
          x: rect.width / 2 + point.x * scale * perspective,
          y: rect.height / 2 + point.y * scale * perspective,
          z: point.z
        };
      });

      const bonds = [...this.model.bonds].sort((a, b) => (points[a.a].z + points[a.b].z) - (points[b.a].z + points[b.b].z));
      bonds.forEach((bond) => {
        const a = points[bond.a];
        const b = points[bond.b];
        const element = this.model.atoms[bond.a].element;
        const color = elementColors[element] ? elementColors[element][0] : "#303526";
        if (bond.stereoStyle) {
          this.drawWedge(context, a, b, color, bond.stereoStyle);
          return;
        }
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const length = Math.hypot(dx, dy) || 1;
        const px = -dy / length;
        const py = dx / length;
        const order = Math.round(bond.order);
        const offsets = order === 3 ? [-4, 0, 4] : order === 2 ? [-2.5, 2.5] : [0];
        offsets.forEach((offset) => {
          context.beginPath();
          context.moveTo(a.x + px * offset, a.y + py * offset);
          context.lineTo(b.x + px * offset, b.y + py * offset);
          context.strokeStyle = color;
          context.lineWidth = bond.order === 1.5 && offset !== 0 ? 1.5 : 3;
          context.setLineDash(bond.order === 1.5 && offset !== 0 ? [4, 3] : []);
          context.stroke();
        });
        context.setLineDash([]);
      });

      points.map((point, index) => ({ ...point, index }))
        .sort((a, b) => a.z - b.z)
        .forEach((point) => {
          const atom = this.model.atoms[point.index];
          const [color, textColor] = elementColors[atom.element] || elementColors.C;
          const radius = atom.element === "H" ? 7 : atom.element === "S" || atom.element === "P" ? 15 : 13;
          const gradient = context.createRadialGradient(
            point.x - radius * 0.35, point.y - radius * 0.4, radius * 0.1,
            point.x, point.y, radius
          );
          gradient.addColorStop(0, "#ffffff");
          gradient.addColorStop(0.18, color);
          gradient.addColorStop(1, color);
          context.beginPath();
          context.arc(point.x, point.y, radius, 0, Math.PI * 2);
          context.fillStyle = gradient;
          context.fill();
          context.strokeStyle = "#171a12";
          context.lineWidth = 1.3;
          context.stroke();
          context.fillStyle = textColor;
          context.font = `700 ${atom.element === "H" ? 8 : 10}px Arial, sans-serif`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(atom.element, point.x, point.y + 0.5);
        });

      if (this.model.stereoLabel) {
        context.fillStyle = "#171a12";
        context.font = "700 10px Arial, sans-serif";
        context.textAlign = "left";
        context.textBaseline = "top";
        context.fillText(`${this.model.stereoLabel} stereochemistry`, 12, 10);
      }
    }
  }

  window.moleculeViewer = new MoleculeViewer(
    document.querySelector("#molecule-canvas"),
    document.querySelector("#structure-display"),
    document.querySelector("#molecule-controls"),
    document.querySelector("#reset-view")
  );
})();
