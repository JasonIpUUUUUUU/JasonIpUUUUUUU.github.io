// Turns the list in my-games.js into the Games section. You shouldn't need to edit this.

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
  if (!game.image) {
    const empty = make("div", "blockout");
    empty.append(make("span", "", "Screenshot, 1280 × 720"));
    return empty;
  }
  const image = make("img");
  image.src = game.image;
  image.alt = `Screenshot of ${game.title}`;
  image.width = 1280;
  image.height = 720;
  return image;
}

function makeGame(game, index) {
  const article = make("article", index === 0 ? "project featured" : "project");
  const details = make("div", "details");
  details.append(make("h3", "", game.title));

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

  article.append(makePicture(game), details);
  return article;
}

document.getElementById("games-list").append(...MY_GAMES.map(makeGame));
