// A tiny platformer in plain JavaScript. Everything is measured in tiles.
// Try changing the numbers in SETTINGS and the blocks in LEVEL first.

const SETTINGS = { speed: 7.5, jump: 18, gravity: 48 };

const LEVEL = {
  width: 32,
  height: 10,
  // Each block is [x, y, width, height]. y = 0 is the top of the screen.
  blocks: [
    [0, 8, 9, 2], [12, 8, 7, 2], [22, 8, 10, 2], // ground, with two gaps
    [6, 5, 3, 1], [13, 5, 3, 1], [18, 3, 3, 1],  // floating platforms
    [25, 6, 2, 2],                               // step
  ],
  // Each cube is [x, y] (its centre).
  cubes: [[7.5, 4.3], [10.5, 5.5], [14.5, 4.3], [19.5, 2.3], [26, 5.3]],
  start: [1.5, 7],
  flag: 30,
};

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const playButton = document.getElementById("play");
const statusText = document.getElementById("status");

const css = getComputedStyle(document.documentElement);
const colour = (name) => css.getPropertyValue(name).trim();
const COLOURS = {
  sky: colour("--block"), grid: colour("--grid"),
  block: colour("--soft-ink"), ink: colour("--ink"), accent: colour("--accent"),
};

const held = { left: false, right: false, jump: false };
let player, cubes, tile, viewWidth;
let running = false;
let lastTime = 0;
let leftover = 0;

function reset() {
  player = { x: LEVEL.start[0], y: LEVEL.start[1], w: 0.8, h: 1, vx: 0, vy: 0, ground: false };
  cubes = LEVEL.cubes.map(([x, y]) => ({ x, y, taken: false }));
}

function respawn() {
  Object.assign(player, { x: LEVEL.start[0], y: LEVEL.start[1], vx: 0, vy: 0 });
}

// ---------- Game rules ----------

const overlaps = (p, [x, y, w, h]) =>
  p.x < x + w && p.x + p.w > x && p.y < y + h && p.y + p.h > y;

function update(dt) {
  player.vx = (held.right - held.left) * SETTINGS.speed;
  if (held.jump && player.ground) player.vy = -SETTINGS.jump;
  player.vy = Math.min(player.vy + SETTINGS.gravity * dt, 25);

  // Move sideways, then push out of any wall we hit.
  player.x += player.vx * dt;
  for (const block of LEVEL.blocks) {
    if (!overlaps(player, block)) continue;
    player.x = player.vx > 0 ? block[0] - player.w : block[0] + block[2];
  }
  player.x = Math.max(0, Math.min(LEVEL.width - player.w, player.x));

  // Move up or down, then land on floors or bump ceilings.
  player.ground = false;
  player.y += player.vy * dt;
  for (const block of LEVEL.blocks) {
    if (!overlaps(player, block)) continue;
    if (player.vy > 0) {
      player.y = block[1] - player.h;
      player.ground = true;
    } else {
      player.y = block[1] + block[3];
    }
    player.vy = 0;
  }

  if (player.y > LEVEL.height + 2) respawn();

  for (const cube of cubes) {
    if (!cube.taken && overlaps(player, [cube.x - 0.4, cube.y - 0.4, 0.8, 0.8])) {
      cube.taken = true;
      const left = cubes.filter((c) => !c.taken).length;
      statusText.textContent = left ? `${left} to go.` : "That's all of them. Get to the flag!";
    }
  }

  if (player.x + player.w > LEVEL.flag && cubes.every((c) => c.taken)) win();
}

function win() {
  statusText.textContent = "Level complete. Thanks for playing!";
  pause("Play again");
  reset();
}

// ---------- Drawing ----------

function resize() {
  const width = canvas.clientWidth;
  const height = Math.max(300, (width * LEVEL.height) / LEVEL.width);
  const ratio = window.devicePixelRatio || 1;
  canvas.style.height = height + "px";
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  tile = canvas.height / LEVEL.height;
  viewWidth = canvas.width / tile;
  draw();
}

function draw() {
  // On small screens the camera follows the player.
  const camera = Math.max(0, Math.min(LEVEL.width - viewWidth, player.x - viewWidth / 2));
  ctx.setTransform(tile, 0, 0, tile, -camera * tile, 0);

  ctx.fillStyle = COLOURS.sky;
  ctx.fillRect(0, 0, LEVEL.width, LEVEL.height);

  ctx.fillStyle = COLOURS.grid;
  const line = 1 / tile;
  for (let x = 0; x <= LEVEL.width; x++) ctx.fillRect(x, 0, line, LEVEL.height);
  for (let y = 0; y <= LEVEL.height; y++) ctx.fillRect(0, y, LEVEL.width, line);

  ctx.fillStyle = COLOURS.block;
  for (const block of LEVEL.blocks) ctx.fillRect(...block);

  ctx.fillStyle = COLOURS.ink;
  ctx.fillRect(LEVEL.flag, 5, 0.12, 3);
  ctx.fillStyle = cubes.every((c) => c.taken) ? COLOURS.accent : COLOURS.ink;
  ctx.fillRect(LEVEL.flag + 0.12, 5, 1.2, 0.8);

  ctx.fillStyle = COLOURS.accent;
  for (const c of cubes) if (!c.taken) ctx.fillRect(c.x - 0.25, c.y - 0.25, 0.5, 0.5);

  ctx.fillStyle = COLOURS.ink;
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.fillStyle = COLOURS.accent;
  ctx.fillRect(player.x + (player.vx < 0 ? 0.1 : 0.4), player.y + 0.22, 0.3, 0.2);
}

// ---------- Loop, start and pause ----------

const STEP = 1 / 120; // fixed steps keep the physics the same on every screen

function loop(time) {
  if (!running) return;
  leftover += Math.min((time - lastTime) / 1000, 0.1);
  lastTime = time;
  while (leftover >= STEP && running) {
    update(STEP);
    leftover -= STEP;
  }
  draw();
  requestAnimationFrame(loop);
}

function play() {
  if (running) return;
  if (cubes.every((c) => !c.taken)) statusText.textContent = "Collect all five cubes, then reach the flag.";
  running = true;
  leftover = 0;
  lastTime = performance.now();
  playButton.hidden = true;
  canvas.focus({ preventScroll: true });
  requestAnimationFrame(loop);
}

function pause(label) {
  running = false;
  held.left = held.right = held.jump = false;
  playButton.textContent = label;
  playButton.hidden = false;
}

// ---------- Controls ----------

const KEYS = {
  ArrowLeft: "left", KeyA: "left",
  ArrowRight: "right", KeyD: "right",
  ArrowUp: "jump", KeyW: "jump", Space: "jump",
};

canvas.addEventListener("keydown", (event) => {
  const action = KEYS[event.code];
  if (!action || !running || event.metaKey || event.ctrlKey || event.altKey) return;
  event.preventDefault(); // stops the page scrolling while you play
  held[action] = true;
});
window.addEventListener("keyup", (event) => {
  if (KEYS[event.code]) held[KEYS[event.code]] = false;
});

for (const button of document.querySelectorAll("[data-key]")) {
  const action = button.dataset.key;
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    play();
    held[action] = true;
  });
  // Keep focus on the game, otherwise pressing a button would pause it.
  button.addEventListener("mousedown", (event) => event.preventDefault());
  for (const end of ["pointerup", "pointercancel", "pointerleave"]) {
    button.addEventListener(end, () => { held[action] = false; });
  }
}

playButton.addEventListener("click", play);
canvas.addEventListener("click", play);
canvas.addEventListener("blur", () => { if (running) pause("Keep playing"); });
window.addEventListener("resize", resize);

reset();
resize();
