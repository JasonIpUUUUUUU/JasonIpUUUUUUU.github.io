// Turns my-upcoming.js into the "Coming next" section. You shouldn't need to edit this.

for (const project of MY_UPCOMING) {
  const article = make("article", "upcoming");
  if (project.background) article.style.backgroundColor = project.background;

  if (project.banner) {
    const banner = make("img", "upcoming-banner");
    banner.src = project.banner;
    banner.alt = project.bannerAlt || "";
    article.append(banner);
  }

  const heading = make("div");
  heading.append(make("h3", "", project.title));
  if (project.summary) heading.append(make("p", "", project.summary));

  const details = make("div");
  for (const text of (project.description || "").split(/\n\s*\n/)) {
    if (text.trim()) details.append(make("p", "", text.trim()));
  }
  if (project.links?.length) {
    const links = make("p", "links");
    links.append(...project.links.map((link) => makeLink(link.url, link.text)));
    details.append(links);
  }

  const words = make("div", "wrap upcoming-words");
  words.append(heading, details);
  article.append(words);
  document.getElementById("upcoming").append(article);
}
