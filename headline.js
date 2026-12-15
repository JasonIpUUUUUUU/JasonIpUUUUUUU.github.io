// The swapping word in the headline. The list itself is in index.html (data-words).
// dropWord() is also used by the Games section as people scroll between genres.

const HEADLINE = {
  wait: 2400,   // how long each word stays, in milliseconds
  drop: 420,    // how long each letter takes to fall
  stagger: 28,  // delay between one letter and the next
};

const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function dropWord(block, word) {
  const oldWidth = block.offsetWidth;
  const letters = [...word].map((letter) => {
    const span = document.createElement("span");
    span.textContent = letter;
    return span;
  });
  block.replaceChildren(...letters);
  if (lessMotion.matches) return; // just swap, with no movement

  // The block stretches or shrinks to fit the new word...
  block.animate(
    [{ width: `${oldWidth}px` }, { width: `${block.offsetWidth}px` }],
    { duration: 350, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  );
  // ...while the letters fall in one by one.
  letters.forEach((letter, i) => dropIn(letter, i * HEADLINE.stagger));
}

// Makes one thing fall into place and bounce as it lands.
function dropIn(element, delay = 0) {
  element.animate(
    [
      { transform: "translateY(-130%)", easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
      { transform: "translateY(0)", offset: 0.6, easing: "ease-out" },
      { transform: "translateY(-12%)", offset: 0.8, easing: "ease-in" },
      { transform: "translateY(0)" },
    ],
    { duration: HEADLINE.drop, delay, fill: "backwards" },
  );
}

{
  const block = document.getElementById("genre");
  const words = block.dataset.words.split(",").map((word) => word.trim());
  let current = 0;
  setInterval(() => {
    // Wait while the tab is hidden or someone is pointing at the word.
    if (document.hidden || block.matches(":hover")) return;
    current = (current + 1) % words.length;
    dropWord(block, words[current]);
  }, HEADLINE.wait);
}
