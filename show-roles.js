// The character select in the Skills section, and the Scrap Games team.
// The words are in my-roles.js. You shouldn't need to edit this.

{
  // Every character is the block from the mini game, holding something.
  const body = '<path class="body" d="M12 16h24v30H12z"/><path class="visor" d="M22 23h10v6H22z"/>';
  const props = {
    lead: '<path d="M42 6h3v40h-3zM45 6h14v10H45z"/>',
    programmer: '<path d="m47 22-7 9 7 9 3-2-5-7 5-7zM53 22l-3 2 5 7-5 7 3 2 7-9z"/>',
    composer: '<path d="M48 9h5v31h-5zM40 33h10v9H40zM53 9h4v5h4v10h-4v-5h-4z"/>',
    artist: '<path d="M49 4h5v22h-5zM47 26h9v5h-9zM48 31h7v8l-3 6-4-6z"/>',
    social: '<path d="M41 8h19v34H41zM44 12v23h13V12zM49 37v2h3v-2z" fill-rule="evenodd"/><path d="m47 18 8 5.5-8 5.5z"/>',
  };

  const tabs = document.getElementById("role-tabs");
  const panel = document.getElementById("role-panel");

  function makeProof(role) {
    const proof = make("div", "proof");
    // Covers of games from my-games.js, found by title.
    const games = (role.games || []).map((title) => MY_GAMES.find((game) => game.title === title)).filter(Boolean);
    if (games.length) {
      const grid = make("div", "covers");
      for (const game of games) {
        const tile = makeLink(game.itch, "", "cover");
        const image = makePicture(game);
        image.alt = "";
        image.sizes = "(max-width: 760px) 45vw, 300px";
        tile.append(image, make("span", "", game.title));
        grid.append(tile);
      }
      proof.append(grid);
    }
    for (const track of role.tracks || []) {
      const figure = make("figure");
      const audio = make("audio");
      audio.controls = true;
      audio.preload = "none";
      audio.src = track.file;
      figure.append(make("figcaption", "", track.title), audio);
      proof.append(figure);
    }
    // BandLab's player only loads once someone picks this role.
    for (const track of role.bandlab || []) {
      const figure = make("figure");
      const player = make("iframe");
      player.src = `https://www.bandlab.com/embed/?id=${track.id}`;
      player.title = `BandLab player: ${track.title}`;
      figure.append(make("figcaption", "", track.title), player);
      proof.append(figure);
    }
    if (role.sprites) {
      const figure = make("figure");
      const sheet = make("div", "sprites");
      sheet.setAttribute("role", "img");
      sheet.setAttribute("aria-label", role.sprites.alt);
      const frames = make("div");
      frames.style.backgroundImage = `url("${role.sprites.file}")`;
      sheet.append(frames);
      figure.append(make("figcaption", "", role.sprites.title), sheet);
      proof.append(figure);
    }
    for (const picture of role.images || []) {
      const image = make("img");
      image.loading = "lazy";
      image.src = picture.file;
      image.alt = picture.alt || "";
      proof.append(image);
    }
    if (role.code) {
      const block = make("pre");
      block.tabIndex = 0; // lets keyboard users scroll long lines
      block.append(make("code", "", role.code.trim()));
      proof.append(block);
    }
    if (role.writing) proof.append(make("blockquote", "", role.writing.trim()));
    if (role.links?.length) {
      const links = make("p", "links");
      links.append(...role.links.map((link) => makeLink(link.url, link.text)));
      proof.append(links);
    }
    return proof;
  }

  function pick(index, slide = true) {
    const role = MY_ROLES[index];
    [...tabs.children].forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    const words = make("div");
    words.append(make("h3", "", role.name), make("p", "", role.text));
    panel.setAttribute("aria-labelledby", tabs.children[index].id);
    const proof = makeProof(role);
    panel.replaceChildren(words, proof);
    if (slide && !lessMotion.matches) {
      proof.animate(
        [{ transform: "translateX(2.5rem)", opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 350, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
      );
    }
  }

  MY_ROLES.forEach((role, i) => {
    const tab = make("button", "role");
    tab.type = "button";
    tab.id = `role-${i}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "role-panel");
    tab.innerHTML = `<svg viewBox="0 0 64 48" aria-hidden="true">${body}${props[role.icon] || ""}</svg>`;
    tab.append(make("span", "", role.name));
    tab.addEventListener("click", () => {
      pick(i);
      if (!lessMotion.matches) hop(tab.querySelector("svg"));
    });
    tabs.append(tab);
  });

  // Arrow keys move between characters, like a real character select.
  tabs.addEventListener("keydown", (event) => {
    const now = [...tabs.children].indexOf(document.activeElement);
    const last = MY_ROLES.length - 1;
    const next = {
      ArrowRight: now === last ? 0 : now + 1,
      ArrowLeft: now === 0 ? last : now - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.children[next].focus();
    tabs.children[next].click();
  });

  pick(0, false);

  // The Scrap Games characters drop in the first time you reach them.
  const team = document.getElementById("team");
  team.innerHTML = `<svg viewBox="12 16 24 30">${body}</svg>`.repeat(10);
  new IntersectionObserver((entries, watcher) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    watcher.disconnect();
    if (!lessMotion.matches) [...team.children].forEach((person, i) => dropIn(person, i * 70));
  }, { threshold: 0.4 }).observe(team);
  for (const person of team.children) {
    person.addEventListener("pointerenter", () => { if (!lessMotion.matches) hop(person); });
  }
}
