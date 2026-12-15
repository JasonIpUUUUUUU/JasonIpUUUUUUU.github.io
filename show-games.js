// Turns my-games.js into the Games section and the Games menu.
// You shouldn't need to edit this.

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function makeLink(href, text, className) {
  const link = make("a", className, text);
  link.href = href;
  return link;
}

function makePicture(game) {
  const image = make("img");
  image.alt = `Cover art for ${game.title}`;
  image.loading = "lazy"; // only downloads when someone scrolls near it
  image.decoding = "async";
  if (game.imageSmall) {
    image.srcset = `${game.imageSmall} 800w, ${game.image} 1200w`;
    image.sizes = "(max-width: 760px) 75vw, 600px";
  }
  image.src = game.image;
  return image;
}

function makeGame(game) {
  const article = make("article", "project");
  const details = make("div", "details");
  details.append(make("h4", "", game.title));

  // A blank line in a description starts a new paragraph.
  for (const text of (game.description || "").split(/\n\s*\n/)) {
    if (text.trim()) details.append(make("p", "", text.trim()));
  }

  if (game.myPart) {
    const part = make("p");
    part.append(make("strong", "", "My part:"), ` ${game.myPart}`);
    details.append(part);
  }

  const facts = make("dl");
  for (const [label, value] of [["Made with", game.madeWith], ["Team", game.team], ["Time", game.time]]) {
    if (!value) continue;
    const fact = make("div");
    fact.append(make("dt", "", label), make("dd", "", value));
    facts.append(fact);
  }
  if (facts.children.length) details.append(facts);

  const links = make("p", "links");
  if (game.itch) links.append(makeLink(game.itch, "Play on itch.io", "button"));
  if (game.code) links.append(makeLink(game.code, "Read the code"));
  if (links.children.length) details.append(links);

  if (game.image) article.append(makePicture(game));
  article.append(details);
  return article;
}

{
  const work = document.getElementById("work");
  const word = document.getElementById("level-word");

  // Games whose genre isn't in GENRES still show, in a group at the end.
  const known = GENRES.map((genre) => genre.name);
  const levels = [...GENRES, { name: "more games", colour: "#bcc2c9" }]
    .map((genre) => ({
      ...genre,
      id: genre.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      games: MY_GAMES.filter((game) =>
        genre.name === "more games" ? !known.includes(game.genre) : game.genre === genre.name),
    }))
    .filter((level) => level.games.length);

  // Upcoming projects come first in the menu.
  const next = make("li");
  next.append(makeLink("#upcoming", "coming next"));
  document.getElementById("games-menu").append(next);

  for (const level of levels) {
    level.section = make("section", "level");
    level.section.id = level.id;
    level.section.append(make("h3", "sr-only", level.name), ...level.games.map(makeGame));
    document.getElementById("games-list").append(level.section);
    for (const card of level.section.querySelectorAll(".project")) riseIn(card);

    // One link beside the games, and one in the menu at the top.
    level.link = makeLink(`#${level.id}`, level.name);
    document.getElementById("level-links").append(level.link);
    const item = make("li");
    item.append(makeLink(`#${level.id}`, level.name));
    document.getElementById("games-menu").append(item);
  }

  let current;
  function enter(level) {
    if (level === current) return;
    const first = !current;
    current = level;
    work.style.setProperty("--level", level.colour);
    for (const other of levels) {
      if (other === level) other.link.setAttribute("aria-current", "true");
      else other.link.removeAttribute("aria-current");
    }
    if (first) word.textContent = level.name;
    else dropWord(word, level.name);
  }

  if (levels.length) enter(levels[0]);

  // The current level is the last one whose top has passed the middle of the screen.
  function checkLevel() {
    const middle = window.innerHeight / 2;
    const passed = levels.filter((level) => level.section.getBoundingClientRect().top <= middle);
    enter(passed.at(-1) || levels[0]);
  }
  if (levels.length) {
    let waiting = false;
    window.addEventListener("scroll", () => {
      if (waiting) return; // check once per frame at most
      waiting = true;
      requestAnimationFrame(() => { waiting = false; checkLevel(); });
    }, { passive: true });
    window.addEventListener("resize", checkLevel);
  }
}

// ---------- Games menu in the top bar ----------
{
  const button = document.getElementById("games-button");
  const menu = document.getElementById("games-menu");
  const wrapper = button.parentElement;

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  }

  button.addEventListener("click", () => setOpen(menu.hidden));
  menu.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
  document.addEventListener("click", (event) => { if (!wrapper.contains(event.target)) setOpen(false); });
  wrapper.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !wrapper.contains(event.relatedTarget)) setOpen(false);
  });
  wrapper.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menu.hidden) return;
    setOpen(false);
    button.focus();
  });
}
