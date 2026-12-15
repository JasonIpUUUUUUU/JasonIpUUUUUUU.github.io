// Turns my-upcoming.js into the "Coming next" section. You shouldn't need to edit this.

// The Scrapmancer logo, cut into letters. Each one is
// [left, top, width, height, position in scrapmancer-letters.webp].
const SCRAPMANCER_LOGO = {
  width: 714, height: 248, sheetWidth: 956, sheetHeight: 206,
  letters: [
    [11, 4, 136, 206, 0], [85, 85, 52, 101, 138], [130, 101, 72, 112, 192], [182, 89, 82, 102, 266],
    [251, 79, 66, 134, 350], [306, 127, 76, 90, 418], [340, 65, 167, 179, 496], [441, 80, 82, 98, 665],
    [519, 112, 55, 76, 749], [574, 100, 66, 110, 806], [631, 74, 80, 108, 874],
  ],
};

function makeScrapmancerLogo(title) {
  const { width, height, sheetWidth, sheetHeight, letters } = SCRAPMANCER_LOGO;
  const logo = make("h3", "logo");
  logo.append(make("span", "sr-only", title));
  letters.forEach(([x, y, w, h, sheetX], i) => {
    const letter = make("span", "logo-letter");
    Object.assign(letter.style, {
      left: `${(x / width) * 100}%`,
      top: `${(y / height) * 100}%`,
      width: `${(w / width) * 100}%`,
      height: `${(h / height) * 100}%`,
      backgroundSize: `${(sheetWidth / w) * 100}% ${(sheetHeight / h) * 100}%`,
      backgroundPosition: `${(sheetX / (sheetWidth - w)) * 100}% 0`,
      animationDelay: `${i * 70}ms`,
    });
    // Letters hop when you point at them.
    letter.addEventListener("pointerenter", () => { if (!lessMotion.matches) hop(letter); });
    logo.append(letter);
  });
  return logo;
}

// Text that starts a line with "Story:" or "Gameplay:" gets its own labelled column.
function makeDescription(text) {
  const columns = make("div", "upcoming-words");
  for (const line of (text || "").split("\n").map((part) => part.trim()).filter(Boolean)) {
    const label = line.match(/^([A-Z][\w ]{1,24}):\s*(.+)$/);
    const column = make("div");
    if (label) column.append(make("h4", "", label[1]), make("p", "", label[2]));
    else column.append(make("p", "", line));
    columns.append(column);
  }
  return columns;
}

{
  const section = document.getElementById("upcoming");

  for (const project of MY_UPCOMING) {
    const isScrapmancer = project.title === "Scrapmancer";
    const article = make("article", "upcoming");
    if (project.background) article.style.backgroundColor = project.background;

    const content = make("div", "wrap");
    content.append(isScrapmancer ? makeScrapmancerLogo(project.title) : make("h3", "", project.title));
    if (project.summary) content.append(make("p", "upcoming-summary", project.summary));
    content.append(makeDescription(project.description));
    if (project.links?.length) {
      const links = make("p", "links");
      links.append(make("span", "", `Follow ${project.title}:`), ...project.links.map((link) => makeLink(link.url, link.text)));
      content.append(links);
    }
    article.append(content);

    if (isScrapmancer) {
      article.classList.add("has-hero");
      const hero = make("div", "hero");
      hero.setAttribute("aria-hidden", "true");
      for (const [part, width, height] of [["hero", 268, 323], ["scrap", 72, 60]]) {
        const image = make("img", `hero-${part}`);
        image.alt = "";
        image.width = width;
        image.height = height;
        image.src = `assets/scrapmancer-${part}.webp`;
        hero.append(image);
      }
      article.append(hero);
    } else if (project.banner) {
      const banner = make("img", "upcoming-banner");
      banner.loading = "lazy";
      banner.alt = project.bannerAlt || "";
      banner.src = project.banner;
      article.prepend(banner);
    }
    section.append(article);

    // Wait for people to arrive, then play. Idle movement stops when it's off screen.
    if (!lessMotion.matches) {
      article.classList.add("waiting");
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) article.classList.replace("waiting", "arrived");
        article.classList.toggle("on-screen", entry.isIntersecting);
      }, { rootMargin: "0px 0px -25% 0px" }).observe(article);
    }
  }
  section.style.backgroundColor = MY_UPCOMING[0]?.background || "";
  section.hidden = !MY_UPCOMING.length;
}
