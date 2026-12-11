// Edit these titles and descriptions to customize the skills earned in Uzun Nərd.
const NARD_SKILLS = [
  { title: "Machine Learning", description: "Train models to recognize patterns in data." },
  { title: "Circuit Design & Electronics", description: "Build circuits and understand electronic systems." },
  { title: "C Programming", description: "Write efficient programs close to the hardware." },
  { title: "Digital Logic & Hardware", description: "Turn logical rules into practical hardware." },
  { title: "Robotics & Embedded Systems", description: "Connect code to sensors, motors, and microcontrollers." },
  { title: "Problem Solving & Engineering", description: "Break complex challenges into practical solutions." }
];

(() => {
  "use strict";

  function initAmbientCanvas() {
    const canvas = document.getElementById("ambient-canvas");
    const context = canvas && canvas.getContext("2d");
    if (!canvas || !context) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const triangles = Array.from({ length: 14 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 28 + Math.random() * 92,
      speed: .00008 + Math.random() * .00012,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI
    }));
    const dice = Array.from({ length: 8 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 10 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      speed: .00012 + Math.random() * .00012
    }));
    const circuits = Array.from({ length: 12 }, (_, index) => ({
      x: (index + Math.random()) / 12,
      y: Math.random(),
      width: 35 + Math.random() * 130,
      direction: Math.random() > .5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2
    }));
    const edges = [];
    for (let first = 0; first < 8; first++) {
      for (let second = first + 1; second < 8; second++) {
        let differences = 0;
        for (let bit = 0; bit < 3; bit++) {
          if (((first >> bit) & 1) !== ((second >> bit) & 1)) differences++;
        }
        if (differences === 1) edges.push([first, second]);
      }
    }

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let lastDrawTimestamp = 0;
    let pointerX = .5;
    let pointerY = .5;
    let targetPointerX = .5;
    let targetPointerY = .5;
    let lastTimestamp = 0;
    const frameInterval = 1000 / 30;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = 1;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const now = performance.now();
      draw(now);
      lastDrawTimestamp = now;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      resumeAnimation();
    }

    function project(vertex, rotation, centerX, centerY, size) {
      const [x, y, z] = vertex;
      const cosX = Math.cos(rotation.x);
      const sinX = Math.sin(rotation.x);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;
      const cosY = Math.cos(rotation.y);
      const sinY = Math.sin(rotation.y);
      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;
      const cosZ = Math.cos(rotation.z);
      const sinZ = Math.sin(rotation.z);
      const x3 = x2 * cosZ - y1 * sinZ;
      const y3 = x2 * sinZ + y1 * cosZ;
      const perspective = 3.2 / (3.2 + z2 * .42);
      return { x: centerX + x3 * size * perspective, y: centerY + y3 * size * perspective };
    }

    function draw(timestamp) {
      if (!width || !height) return;
      const time = reduceMotion.matches ? 0 : timestamp;
      const delta = lastTimestamp ? Math.min(timestamp - lastTimestamp, 40) : 16;
      lastTimestamp = timestamp;
      if (!reduceMotion.matches) {
        const pointerEase = 1 - Math.pow(.965, delta / 16);
        pointerX += (targetPointerX - pointerX) * pointerEase;
        pointerY += (targetPointerY - pointerY) * pointerEase;
      }
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      triangles.forEach((shape, index) => {
        if (!reduceMotion.matches) shape.phase += delta * shape.speed;
        const drift = Math.sin(shape.phase) * 28;
        const x = shape.x * width + (pointerX - .5) * shape.size * .18;
        const y = shape.y * height + drift + (pointerY - .5) * shape.size * .12;
        const size = shape.size;
        context.save();
        context.translate(x, y);
        context.rotate(shape.angle + Math.sin(shape.phase * .55) * .08);
        context.beginPath();
        context.moveTo(0, -size);
        context.lineTo(size * .72, size * .5);
        context.lineTo(-size * .72, size * .5);
        context.closePath();
        context.fillStyle = index % 2 ? "rgba(29,78,216,.055)" : "rgba(56,189,248,.035)";
        context.fill();
        context.strokeStyle = "rgba(56,189,248,.11)";
        context.lineWidth = 1;
        context.stroke();
        context.restore();
      });

      circuits.forEach((line, index) => {
        const pulse = reduceMotion.matches ? 0 : Math.sin(time * .00035 + line.phase) * 5;
        const startX = line.x * width;
        const startY = line.y * height + (pointerY - .5) * 8;
        const bendX = startX + line.direction * (line.width * .42 + pulse);
        const endX = startX + line.direction * (line.width + pulse);
        const endY = startY + 18 + Math.sin(line.phase) * 5;
        context.beginPath();
        context.moveTo(startX, startY);
        context.lineTo(bendX, startY);
        context.lineTo(bendX, endY);
        context.lineTo(endX, endY);
        context.strokeStyle = index % 3 ? "rgba(56,189,248,.08)" : "rgba(59,130,246,.11)";
        context.lineWidth = 1;
        context.stroke();
        context.beginPath();
        context.arc(endX, endY, 2, 0, Math.PI * 2);
        context.fillStyle = "rgba(56,189,248,.22)";
        context.fill();
      });

      dice.forEach((particle, index) => {
        if (!reduceMotion.matches) particle.phase += delta * particle.speed;
        const centerX = particle.x * width + (pointerX - .5) * 18;
        const centerY = particle.y * height + Math.sin(particle.phase) * 12 + (pointerY - .5) * 15;
        const rotation = {
          x: particle.phase * .75,
          y: particle.phase * .58 + index,
          z: particle.phase * .34
        };
        const vertices = Array.from({ length: 8 }, (_, vertex) => project(
          [vertex & 1 ? 1 : -1, vertex & 2 ? 1 : -1, vertex & 4 ? 1 : -1],
          rotation,
          centerX,
          centerY,
          particle.size
        ));
        context.beginPath();
        edges.forEach(([from, to]) => {
          context.moveTo(vertices[from].x, vertices[from].y);
          context.lineTo(vertices[to].x, vertices[to].y);
        });
        context.strokeStyle = "rgba(142,205,255,.21)";
        context.lineWidth = 1;
        context.stroke();
        context.beginPath();
        context.arc(centerX, centerY, 1.5, 0, Math.PI * 2);
        context.fillStyle = "rgba(243,240,230,.38)";
        context.fill();
      });

    }

    function animate(timestamp) {
      frameId = 0;
      if (timestamp - lastDrawTimestamp >= frameInterval) {
        draw(timestamp);
        lastDrawTimestamp = timestamp;
      }
      if (!reduceMotion.matches && document.visibilityState === "visible") {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function resumeAnimation() {
      if (reduceMotion.matches || document.visibilityState !== "visible" || frameId) return;
      frameId = window.requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", event => {
      targetPointerX = event.clientX / Math.max(width, 1);
      targetPointerY = event.clientY / Math.max(height, 1);
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else {
        lastTimestamp = 0;
        lastDrawTimestamp = 0;
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        resumeAnimation();
      }
    });
    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", () => {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        if (reduceMotion.matches) draw(performance.now());
        else {
          lastDrawTimestamp = 0;
          resumeAnimation();
        }
      });
    } else if (typeof reduceMotion.addListener === "function") {
      reduceMotion.addListener(() => {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        if (reduceMotion.matches) draw(performance.now());
        else {
          lastDrawTimestamp = 0;
          resumeAnimation();
        }
      });
    }

    resize();
  }

  function initNardCursor() {
    const cursor = document.querySelector(".nard-cursor");
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.documentElement.classList.add("has-custom-cursor");
    let targetX = 0;
    let targetY = 0;
    let frameId = 0;

    function animate() {
      cursor.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate3d(-50%, -50%, 0)`;
      frameId = 0;
    }

    function schedulePointer(event) {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-visible");
      if (!frameId) frameId = window.requestAnimationFrame(animate);
    }

    function updateHover(target) {
      const element = target instanceof Element ? target : null;
      cursor.classList.toggle("is-hovering", Boolean(element && element.closest("a, button:not(:disabled), .point, .bar-half, [role='button']")));
    }

    document.addEventListener("pointermove", schedulePointer, { passive: true });
    document.addEventListener("pointerover", event => updateHover(event.target), { passive: true });
    document.addEventListener("pointerout", event => {
      if (event.relatedTarget instanceof Element) updateHover(event.relatedTarget);
      else {
        cursor.classList.remove("is-visible", "is-hovering");
      }
    }, { passive: true });
    document.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"), { passive: true });
    document.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"), { passive: true });
    window.addEventListener("blur", () => cursor.classList.remove("is-visible", "is-hovering", "is-pressed"));
  }

  function initScrollReveals() {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(item => item.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: .18, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach(item => observer.observe(item));
  }

  if (typeof document !== "undefined") {
    document.documentElement.classList.add("has-js");
    initAmbientCanvas();
    initNardCursor();
    initScrollReveals();
  }

  const cloneState = state => ({
    points: state.points.slice(),
    bar: state.bar.slice(),
    off: state.off.slice(),
    headMoves: state.headMoves.slice(),
    firstTurn: state.firstTurn.slice(),
    openingDouble: state.openingDouble.slice()
  });

  function initialState() {
    const points = Array(24).fill(0);
    points[12] = -15;
    points[0] = 15;
    return {
      points,
      bar: [0, 0],
      off: [0, 0],
      headMoves: [0, 0],
      firstTurn: [true, true],
      openingDouble: [false, false]
    };
  }

  function playerIndex(player) {
    return player === -1 ? 0 : 1;
  }

  function pointAtProgress(player, progress) {
    return player === -1 ? (12 + progress) % 24 : progress;
  }

  function progressAtPoint(player, point) {
    return player === -1 ? (point - 12 + 24) % 24 : point;
  }

  function canBearOff(state, player) {
    if (state.bar[playerIndex(player)] > 0) return false;
    return state.points.every((count, point) => {
      if (Math.sign(count) !== player || count === 0) return true;
      return progressAtPoint(player, point) >= 18;
    });
  }

  function canLand(state, destination, player) {
    return destination >= 0 && destination <= 23 &&
      (state.points[destination] === 0 ||
      Math.sign(state.points[destination]) === player);
  }

  function bearOffProgress(state, player, die) {
    if (!canBearOff(state, player)) return null;
    const distances = [];
    for (let point = 0; point < 24; point++) {
      if (Math.sign(state.points[point]) === player) {
        distances.push(24 - progressAtPoint(player, point));
      }
    }
    if (distances.includes(die)) return 24 - die;
    if (distances.some(distance => distance > die)) return null;
    const highestDistance = Math.max(...distances.filter(distance => distance < die));
    return Number.isFinite(highestDistance) ? 24 - highestDistance : null;
  }

  function movesForDie(state, player, die) {
    const moves = [];
    const barIndex = playerIndex(player);
    const head = player === -1 ? 12 : 0;
    const headMoveLimit = state.openingDouble[barIndex] ? 2 : 1;
    if (state.bar[barIndex] > 0) return moves;

    for (let point = 0; point < 24; point++) {
      if (Math.sign(state.points[point]) !== player) continue;
      if (point === head && state.headMoves[barIndex] >= headMoveLimit) continue;
      const progress = progressAtPoint(player, point);
      const destinationProgress = progress + die;
      if (destinationProgress > 23) {
        if (bearOffProgress(state, player, die) === progress) {
          moves.push({ from: point, to: "off", die });
        }
        continue;
      }
      const destination = pointAtProgress(player, destinationProgress);
      if (canLand(state, destination, player)) moves.push({ from: point, to: destination, die });
    }
    return moves;
  }

  function applyMove(state, move, player) {
    const next = cloneState(state);
    const index = playerIndex(player);
    if (move.from === "bar") {
      next.bar[index]--;
    } else {
      next.points[move.from] -= player;
      if (move.from === (player === -1 ? 12 : 0)) next.headMoves[index]++;
    }
    if (move.to === "off") {
      next.off[index]++;
    } else {
      next.points[move.to] += player;
    }
    return next;
  }

  function enumerateSequences(state, player, dice) {
    if (!dice.length) return [[]];
    const results = [];
    const seen = new Set();
    for (let i = 0; i < dice.length; i++) {
      const die = dice[i];
      const remaining = dice.slice(0, i).concat(dice.slice(i + 1));
      const moves = movesForDie(state, player, die);
      if (!moves.length) continue;
      for (const move of moves) {
        const next = applyMove(state, move, player);
        const tails = enumerateSequences(next, player, remaining);
        for (const tail of tails) {
          const sequence = [move].concat(tail);
          const signature = sequence.map(item => `${item.from}-${item.to}-${item.die}`).join("|");
          if (!seen.has(signature)) {
            seen.add(signature);
            results.push(sequence);
          }
        }
      }
    }
    return results.length ? results : [[]];
  }

  function legalSequences(state, player, dice) {
    if (!dice.length) return [[]];
    const sequences = enumerateSequences(state, player, dice);
    const longest = Math.max(...sequences.map(sequence => sequence.length));
    let filtered = sequences.filter(sequence => sequence.length === longest);
    if (dice.length === 2 && dice[0] !== dice[1] && longest === 1) {
      const highDieUsed = filtered.some(sequence => sequence[0].die === Math.max(...dice));
      if (highDieUsed) filtered = filtered.filter(sequence => sequence[0].die === Math.max(...dice));
    }
    return filtered;
  }

  function validMovesFrom(state, player, dice, from) {
    const options = legalSequences(state, player, dice);
    const choices = [];
    const keys = new Set();
    for (const sequence of options) {
      if (!sequence.length || sequence[0].from !== from) continue;
      const move = sequence[0];
      const key = `${move.from}-${move.to}-${move.die}`;
      if (!keys.has(key)) {
        keys.add(key);
        choices.push(move);
      }
    }
    return choices;
  }

  function removeDie(dice, die) {
    const index = dice.indexOf(die);
    return index < 0 ? dice.slice() : dice.slice(0, index).concat(dice.slice(index + 1));
  }

  const engine = {
    initialState,
    movesForDie,
    applyMove,
    legalSequences,
    validMovesFrom,
    canBearOff,
    pointAtProgress,
    progressAtPoint
  };
  if (typeof window !== "undefined") window.BackgammonEngine = engine;
  if (typeof module !== "undefined" && module.exports) module.exports = engine;
  if (typeof document === "undefined") return;

  const board = document.getElementById("backgammon-board");
  if (!board) return;

  const game = {
    state: initialState(),
    player: -1,
    dice: [],
    displayDice: [],
    selected: null,
    legal: [],
    rolling: false,
    gameOver: false,
    winner: null,
    unlocked: new Set(),
    turnToken: 0
  };
  let audioContext;
  const $ = id => document.getElementById(id);
  const boardOrder = [
    ...Array.from({ length: 6 }, (_, i) => 23 - i),
    ...Array.from({ length: 6 }, (_, i) => 17 - i),
    ...Array.from({ length: 6 }, (_, i) => i),
    ...Array.from({ length: 6 }, (_, i) => 6 + i)
  ];

  function pointPosition(point) {
    if (point >= 12) return { row: 1, col: point <= 17 ? 25 - point : 24 - point };
    return { row: 2, col: point <= 5 ? point + 1 : point + 2 };
  }

  function makePoint(point) {
    const { row, col } = pointPosition(point);
    const element = document.createElement("button");
    element.type = "button";
    element.className = `point ${row === 1 ? "top" : "bottom"}`;
    element.dataset.point = String(point);
    if (point === 0 || point === 12) element.classList.add("head-point");
    element.style.gridRow = String(row);
    element.style.gridColumn = String(col);
    element.setAttribute("aria-label", `Point ${point + 1}${point === 0 || point === 12 ? ", Head" : ""}`);
    element.addEventListener("click", () => handlePointClick(point));
    return element;
  }

  function createBoard() {
    board.replaceChildren();
    for (const point of boardOrder) board.appendChild(makePoint(point));
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.innerHTML = '<div class="bar-half top-half" data-bar="ai"><span class="bar-count"></span><span class="bar-title">BAR</span></div><div class="bar-half bottom-half" data-bar="player"><span class="bar-title">BAR</span><span class="bar-count"></span></div>';
    bar.querySelector('[data-bar="player"]').addEventListener("click", () => handlePointClick("bar"));
    board.appendChild(bar);
    const diceArea = document.createElement("div");
    diceArea.id = "dice-area";
    diceArea.className = "board-dice-area";
    diceArea.setAttribute("aria-label", "Dice result");
    board.appendChild(diceArea);
    render();
  }

  function pipMarkup(value) {
    const positions = {
      1: [[2, 2]],
      2: [[1, 1], [3, 3]],
      3: [[1, 1], [2, 2], [3, 3]],
      4: [[1, 1], [1, 3], [3, 1], [3, 3]],
      5: [[1, 1], [1, 3], [2, 2], [3, 1], [3, 3]],
      6: [[1, 1], [2, 1], [3, 1], [1, 3], [2, 3], [3, 3]]
    };
    return `<span class="die-pips" aria-hidden="true">${positions[value].map(([row, column]) => `<i class="pip" style="grid-area:${row}/${column}"></i>`).join("")}</span>`;
  }

  function renderDice() {
    const diceArea = $("dice-area");
    const faces = game.displayDice;
    const faceValues = { front: 1, back: 6, right: 2, left: 5, top: 3, bottom: 4 };
    const restingRotations = {
      1: [0, 0],
      2: [0, -90],
      3: [-90, 0],
      4: [90, 0],
      5: [0, 90],
      6: [0, 180]
    };
    const faceMarkup = faces.map((face, index) => {
      const [faceX, faceY] = restingRotations[face.value];
      const landingX = faceX + (index ? 5 : -5);
      const landingY = faceY + (index ? -6 : 6);
      const stateClasses = [game.rolling ? "is-rolling" : "", face.used ? "is-used" : ""].filter(Boolean).join(" ");
      const faceMarkup = Object.entries(faceValues).map(([name, value]) =>
        `<span class="die-face face-${name}">${pipMarkup(value)}</span>`
      ).join("");
      return `<span class="die-landing die-${index + 1} ${stateClasses}" role="img" aria-label="Die ${index + 1}: ${face.value}${face.used ? ", used" : ""}">
        <span class="die-contact-shadow"></span>
        <span class="die-cube" style="--landing-x:${landingX}deg;--landing-y:${landingY}deg;--landing-z:${index ? 7 : -6}deg;--roll-x:${540 + face.value * 90}deg;--roll-y:${720 + index * 180}deg;--roll-z:${360 + face.value * 45}deg">${faceMarkup}</span>
      </span>`;
    }).join("");
    diceArea.innerHTML = faceMarkup;
  }

  function checkerMarkup(player, count) {
    const visible = count;
    let markup = `<div class="checker-stack" aria-hidden="true">`;
    for (let i = 0; i < visible; i++) markup += `<span class="checker ${player === -1 ? "ai" : "player"}"></span>`;
    markup += "</div>";
    if (count > visible) markup += `<span class="checker-count">${count}</span>`;
    return markup;
  }

  function render() {
    board.classList.toggle("is-disabled", game.gameOver);
    board.setAttribute("aria-disabled", String(game.gameOver));
    for (const element of board.querySelectorAll(".point")) {
      const point = Number(element.dataset.point);
      const count = game.state.points[point];
      const owner = Math.sign(count);
      element.disabled = game.gameOver;
      element.classList.toggle("selected-point", game.selected === point);
      element.classList.toggle("legal-point", game.legal.some(move => move.to === point));
      const headLabel = point === 0 || point === 12 ? " · HEAD" : "";
      element.innerHTML = `<span class="point-label">${point + 1}${headLabel}</span>${count ? checkerMarkup(owner, Math.abs(count)) : ""}`;
    }
    const playerBar = board.querySelector('[data-bar="player"]');
    const aiBar = board.querySelector('[data-bar="ai"]');
    playerBar.classList.toggle("legal-bar", game.legal.some(move => move.from === "bar"));
    playerBar.querySelector(".bar-count").textContent = game.state.bar[0] ? String(game.state.bar[0]) : "";
    aiBar.querySelector(".bar-count").textContent = game.state.bar[1] ? String(game.state.bar[1]) : "";
    $("player-off-count").textContent = `${game.state.off[0]}/15`;
    $("ai-off-count").textContent = `${game.state.off[1]}/15`;
    const canPlayerBearOff = game.player === -1 && game.legal.some(move => move.to === "off") && !game.rolling && !game.gameOver;
    $("bear-off-button").disabled = !canPlayerBearOff;
    $("bear-off-button").classList.toggle("is-available", canPlayerBearOff);
    playerBar.querySelectorAll(".checker").forEach(element => element.remove());
    aiBar.querySelectorAll(".checker").forEach(element => element.remove());
    for (let i = 0; i < Math.min(game.state.bar[0], 3); i++) playerBar.insertAdjacentHTML("afterbegin", '<span class="checker ai"></span>');
    for (let i = 0; i < Math.min(game.state.bar[1], 3); i++) aiBar.insertAdjacentHTML("afterbegin", '<span class="checker player"></span>');
    const yourTurn = game.player === -1;
    $("turn-label").textContent = game.gameOver ? "Game complete" : yourTurn ? "Your turn" : "Computer's turn";
    $("turn-label").parentElement.classList.toggle("ai-turn", !yourTurn && !game.gameOver);
    $("roll-button").disabled = game.rolling || game.gameOver || !yourTurn || game.dice.length > 0;
    const gameOverModal = $("game-over-modal");
    gameOverModal.hidden = !game.gameOver;
    if (game.gameOver) {
      const playerWon = game.winner === -1;
      $("game-over-title").textContent = playerWon ? "You Won!" : "Computer Won!";
      $("game-over-score").textContent = playerWon
        ? `Final score: YOU ${game.state.off[0]}/15 — CPU ${game.state.off[1]}/15`
        : `Final score: CPU ${game.state.off[1]}/15 — YOU ${game.state.off[0]}/15`;
    }
    renderDice();
    updateSkills();
  }

  function checkerAnchor(position, player) {
    if (position === "bar") {
      return board.querySelector(`[data-bar="${player === -1 ? "player" : "ai"}"]`);
    }
    if (position === "off") {
      return $(player === -1 ? "player-off-count" : "ai-off-count");
    }
    return board.querySelector(`[data-point="${position}"]`);
  }

  function animateChecker(from, to, player) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!board.getBoundingClientRect().width) return;
    const source = checkerAnchor(from, player);
    const target = checkerAnchor(to, player);
    if (!source || !target) return;
    const sourceRect = source.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;
    const dx = endX - startX;
    const dy = endY - startY;
    const flight = document.createElement("span");
    flight.className = `checker ${player === -1 ? "ai" : "player"} checker-flight`;
    flight.style.transform = `translate3d(${startX}px,${startY}px,0) translate(-50%,-50%)`;
    document.body.appendChild(flight);
    const startTime = performance.now();
    const duration = 500;
    const arcHeight = 42 + Math.min(42, Math.abs(dx) * .06);

    function animateFrame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const arc = Math.sin(progress * Math.PI) * arcHeight;
      const scale = 1 + Math.sin(progress * Math.PI) * .16;
      const x = startX + dx * eased;
      const y = startY + dy * eased - arc;
      flight.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%) scale(${scale})`;
      if (progress < 1) {
        window.requestAnimationFrame(animateFrame);
      } else {
        flight.remove();
      }
    }

    window.requestAnimationFrame(animateFrame);
    if (to !== "off") {
      window.setTimeout(() => {
        const stack = target.querySelector(".checker-stack");
        const arriving = stack && Array.from(stack.querySelectorAll(".checker")).reverse()
          .find(checker => checker.classList.contains(player === -1 ? "ai" : "player"));
        if (!arriving) return;
        arriving.classList.add("is-arriving");
        window.setTimeout(() => arriving.classList.remove("is-arriving"), duration);
      }, 0);
    }
    target.classList.add("just-landed");
    window.setTimeout(() => target.classList.remove("just-landed"), 520);
  }

  function consumeDisplayDie(value) {
    const face = game.displayDice.find(candidate => candidate.value === value && !candidate.used);
    if (face) face.used = true;
  }

  function setMessage(message) {
    $("game-message").textContent = message;
  }

  function unlockNextSkill() {
    const index = game.unlocked.size;
    if (index >= NARD_SKILLS.length) return;
    game.unlocked.add(index);
    updateSkills();
    playUnlockSound();
    showToast(NARD_SKILLS[index].title);
  }

  function playUnlockSound() {
    const AudioContextType = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextType) return;
    if (!audioContext) audioContext = new AudioContextType();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(740, now);
    oscillator.frequency.exponentialRampToValueAtTime(1100, now + 0.12);
    volume.gain.setValueAtTime(0.0001, now);
    volume.gain.exponentialRampToValueAtTime(0.055, now + 0.025);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.25);
  }

  function updateSkills() {
    const list = $("skill-list");
    if (!list) return;
    const unlockState = NARD_SKILLS.map((_, index) => game.unlocked.has(index) ? "1" : "0").join("");
    if (list.dataset.unlockState !== unlockState) {
      list.replaceChildren(...NARD_SKILLS.map((skill, index) => {
        const unlocked = game.unlocked.has(index);
        const card = document.createElement("article");
        card.className = `skill-card ${unlocked ? "is-unlocked" : "is-locked"}`;
        card.setAttribute("role", "listitem");

        const icon = document.createElement("span");
        icon.className = "skill-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = unlocked ? "✦" : "🔒";

        const content = document.createElement("span");
        content.className = "skill-copy";
        const title = document.createElement("span");
        title.className = "skill-title";
        title.textContent = unlocked ? skill.title : `Locked Skill #${index + 1}`;
        const description = document.createElement("span");
        description.className = "skill-description";
        description.textContent = unlocked ? skill.description : "Complete a turn to reveal";
        content.append(title, description);
        card.append(icon, content);
        return card;
      }));
      list.dataset.unlockState = unlockState;
    }
    const count = game.unlocked.size;
    $("skill-count").textContent = `${count} / ${NARD_SKILLS.length}`;
    $("skill-progress").style.transform = `scaleX(${count / NARD_SKILLS.length})`;
  }

  function showToast(skillName) {
    const region = $("toast-region");
    const toast = document.createElement("div");
    toast.className = "skill-toast";
    const star = document.createElement("span");
    star.className = "toast-star";
    star.setAttribute("aria-hidden", "true");
    star.textContent = "✦";
    const content = document.createElement("span");
    const label = document.createElement("span");
    label.className = "toast-label";
    label.textContent = "SKILL UNLOCKED";
    const name = document.createElement("span");
    name.className = "toast-name";
    name.textContent = skillName;
    content.append(label, name);
    toast.append(star, content);
    region.appendChild(toast);
    window.setTimeout(() => {
      toast.style.animation = "toast-out .25s ease forwards";
      window.setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function currentSequences() {
    return legalSequences(game.state, game.player, game.dice);
  }

  function finishGame(winner) {
    game.gameOver = true;
    game.winner = winner;
    game.turnToken++;
    game.rolling = false;
    game.selected = null;
    game.legal = [];
    game.dice = [];
    game.displayDice = [];
    if (winner === -1) {
      while (game.unlocked.size < NARD_SKILLS.length) unlockNextSkill();
      setMessage("You Won! All 15 checkers borne off.");
    } else {
      setMessage("Computer Won!");
    }
  }

  function finishTurnIfNeeded() {
    if (game.state.off[0] === 15) {
      finishGame(-1);
      return true;
    }
    if (game.state.off[1] === 15) {
      finishGame(1);
      return true;
    }
    if (!game.dice.length) {
      endTurn();
      return true;
    }
    return false;
  }

  function endTurn() {
    const endingPlayerIndex = playerIndex(game.player);
    if (game.player === -1) unlockNextSkill();
    game.state.headMoves[endingPlayerIndex] = 0;
    game.state.openingDouble[endingPlayerIndex] = false;
    game.selected = null;
    game.legal = [];
    game.dice = [];
    game.displayDice = [];
    if (game.player === -1) {
      game.player = 1;
      render();
      window.setTimeout(playAiTurn, 700);
    } else {
      game.player = -1;
      setMessage("Your turn. Roll the dice.");
      render();
    }
  }

  function handlePointClick(from) {
    if (game.player !== -1 || game.rolling || game.gameOver || !game.dice.length) return;
    if (from === "bar" && game.state.bar[0] > 0) {
      const moves = validMovesFrom(game.state, game.player, game.dice, "bar");
      if (moves.length) {
        game.selected = "bar";
        game.legal = moves;
        setMessage("Enter from the bar first — choose a highlighted point.");
        render();
      }
      return;
    }
    if (game.selected !== null && game.legal.some(move => move.to === from)) {
      performMove(game.legal.find(move => move.to === from));
      return;
    }
    if (game.selected === from) {
      game.selected = null;
      game.legal = [];
      setMessage("Select one of your checkers to see its legal moves.");
      render();
      return;
    }
    const count = typeof from === "number" ? game.state.points[from] : 0;
    if (count < 0) {
      const moves = validMovesFrom(game.state, game.player, game.dice, from);
      if (moves.length) {
        game.selected = from;
        game.legal = moves;
        setMessage(moves.some(move => move.to === "off") ? "Choose a highlighted point or bear off." : "Choose a highlighted destination.");
      } else {
        game.selected = null;
        game.legal = [];
        setMessage("That checker has no legal move with the remaining dice.");
      }
      render();
    }
  }

  function performMove(move) {
    animateChecker(move.from, move.to, -1);
    game.state = applyMove(game.state, move, -1);
    consumeDisplayDie(move.die);
    game.dice = removeDie(game.dice, move.die);
    if (move.to === "off") {
      setMessage("Checker borne off — nice work!");
    } else if (move.to >= 6 && move.to <= 11) {
      setMessage("Advancing your checkers toward home.");
    } else {
      setMessage("Good move. Keep going!");
    }
    game.selected = null;
    game.legal = [];
    const completed = finishTurnIfNeeded();
    if (!completed) {
      const sequences = currentSequences();
      if (sequences.every(sequence => !sequence.length)) {
        game.dice = [];
        setMessage("No more legal moves — passing the remaining dice.");
        endTurn();
      }
    }
    render();
  }

  function rollDice() {
    if (game.rolling || game.gameOver || game.player !== -1 || game.dice.length) return;
    game.rolling = true;
    const token = game.turnToken;
    setMessage("Rolling...");
    const first = 1 + Math.floor(Math.random() * 6);
    const second = 1 + Math.floor(Math.random() * 6);
    game.displayDice = [{ value: first, used: false }, { value: second, used: false }];
    render();
    window.setTimeout(() => {
      if (token !== game.turnToken) return;
      game.dice = first === second ? [first, first, first, first] : [first, second];
      const playerIndexForRoll = playerIndex(game.player);
      game.state.openingDouble[playerIndexForRoll] = game.state.firstTurn[playerIndexForRoll] &&
        first === second && [3, 4, 6].includes(first);
      game.state.firstTurn[playerIndexForRoll] = false;
      game.rolling = false;
      setMessage(first === second ? `Double ${first}s! You have four moves.` : "Select one of your checkers to see its legal moves.");
      render();
      const sequences = currentSequences();
      if (sequences.every(sequence => !sequence.length)) {
        setMessage("No legal moves — passing your turn.");
        window.setTimeout(() => {
          if (token === game.turnToken && game.player === -1 && !game.gameOver) endTurn();
        }, 850);
      }
    }, 720);
  }

  function playAiTurn() {
    if (game.gameOver || game.player !== 1) return;
    const first = 1 + Math.floor(Math.random() * 6);
    const second = 1 + Math.floor(Math.random() * 6);
    game.dice = first === second ? [first, first, first, first] : [first, second];
    game.displayDice = [{ value: first, used: false }, { value: second, used: false }];
    const aiIndex = playerIndex(game.player);
    game.state.openingDouble[aiIndex] = false;
    game.state.firstTurn[aiIndex] = false;
    game.rolling = true;
    const token = game.turnToken;
    setMessage("Computer is rolling...");
    render();
    const playNextMove = () => {
      if (token !== game.turnToken || game.gameOver || game.player !== 1) return;
      const sequences = legalSequences(game.state, 1, game.dice);
      const playableSequences = sequences.filter(sequence => sequence.length);
      if (!playableSequences.length) {
        endTurn();
        return;
      }
      const maxBearOffs = Math.max(...playableSequences.map(sequence =>
        sequence.filter(move => move.to === "off").length
      ));
      const prioritizedSequences = maxBearOffs
        ? playableSequences.filter(sequence =>
          sequence.filter(move => move.to === "off").length === maxBearOffs
        )
        : playableSequences;
      const immediateBearOffs = prioritizedSequences.filter(sequence => sequence[0].to === "off");
      const candidates = immediateBearOffs.length ? immediateBearOffs : prioritizedSequences;
      const move = candidates[0][0];
      animateChecker(move.from, move.to, 1);
      game.state = applyMove(game.state, move, 1);
      consumeDisplayDie(move.die);
      game.dice = removeDie(game.dice, move.die);
      render();
      if (game.state.off[1] === 15) {
        finishGame(1);
        render();
      } else if (!game.dice.length) {
        endTurn();
      } else {
        window.setTimeout(playNextMove, 480);
      }
    };
    window.setTimeout(() => {
      if (token !== game.turnToken || game.gameOver || game.player !== 1) return;
      game.rolling = false;
      render();
      playNextMove();
    }, 850);
  }

  $("roll-button").addEventListener("click", rollDice);
  $("bear-off-button").addEventListener("click", () => {
    const move = game.legal.find(option => option.to === "off");
    if (move) performMove(move);
  });
  function resetGame() {
    game.turnToken++;
    game.state = initialState();
    game.player = -1;
    game.dice = [];
    game.displayDice = [];
    game.selected = null;
    game.legal = [];
    game.rolling = false;
    game.gameOver = false;
    game.winner = null;
    game.unlocked.clear();
    setMessage("New game ready. Roll the dice to start your turn.");
    render();
  }
  $("new-game-button").addEventListener("click", resetGame);
  $("play-again-button").addEventListener("click", resetGame);
  document.querySelector(".menu-toggle").addEventListener("click", event => {
    const button = event.currentTarget;
    const nav = $("primary-nav");
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !isOpen);
  });
  let activeView = document.querySelector(".view-panel.is-active");
  let leavingView = null;
  let viewSwitchTimer = null;
  let viewSwitchToken = 0;

  function showView(name, updateHistory) {
    const nextView = document.querySelector(`[data-view="${name}"]`);
    if (!nextView) return;
    if (updateHistory && window.location.hash !== `#${name}`) {
      window.history.pushState(null, "", `#${name}`);
    }
    window.scrollTo(0, 0);
    if (activeView === nextView) {
      if (name === "home") nextView.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    viewSwitchToken++;
    const token = viewSwitchToken;
    window.clearTimeout(viewSwitchTimer);
    if (leavingView) {
      leavingView.hidden = true;
      leavingView.classList.remove("is-leaving");
      leavingView = null;
    }

    const previousView = activeView;
    activeView = nextView;
    if (previousView) {
      previousView.classList.remove("is-active");
      previousView.classList.add("is-leaving");
      leavingView = previousView;
    }
    nextView.hidden = false;
    nextView.scrollTop = 0;
    nextView.classList.remove("is-leaving");
    nextView.classList.add("is-active");
    nextView.setAttribute("aria-hidden", "false");
    if (previousView) previousView.setAttribute("aria-hidden", "true");

    document.querySelectorAll("#primary-nav a[href^='#']").forEach(link => {
      if (link.hash === `#${name}`) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    viewSwitchTimer = window.setTimeout(() => {
      if (token !== viewSwitchToken || !previousView) return;
      previousView.hidden = true;
      previousView.classList.remove("is-leaving");
      leavingView = null;
    }, 190);
  }

  document.querySelectorAll("a[href='#home'], a[href='#about'], a[href='#projects']").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showView(link.hash.slice(1), true);
      $("primary-nav").classList.remove("is-open");
      document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    });
  });
  document.querySelector(".scroll-cue").addEventListener("click", event => {
    event.preventDefault();
    const home = $("home");
    const target = $("home-overview");
    const targetTop = target.getBoundingClientRect().top - home.getBoundingClientRect().top + home.scrollTop;
    home.scrollTo({
      top: targetTop,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    });
    window.scrollTo(0, 0);
  });
  document.querySelectorAll("[data-project-target]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const target = document.getElementById(link.dataset.projectTarget);
      if (!target) return;
      showView("projects", true);
      $("primary-nav").classList.remove("is-open");
      document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
      window.setTimeout(() => {
        const projectsView = $("projects");
        if (activeView !== projectsView) return;
        const targetTop = target.getBoundingClientRect().top - projectsView.getBoundingClientRect().top + projectsView.scrollTop - 28;
        projectsView.scrollTo({
          top: Math.max(0, targetTop),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }, 205);
    });
  });
  window.addEventListener("hashchange", () => showView(window.location.hash.slice(1) || "home", false));
  $("current-year").textContent = new Date().getFullYear();

  createBoard();
  const initialView = window.location.hash.slice(1);
  if (initialView && initialView !== "home") showView(initialView, false);
  setMessage("Roll the dice to start your turn.");
  updateSkills();
})();
