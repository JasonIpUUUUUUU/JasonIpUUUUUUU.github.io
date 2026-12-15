// YOUR GAMES: edit this file to add or change a game.
//
// - Each game appears under its genre. The genre must match a name in GENRES.
// - A genre with no games is left off the page and out of the Games menu.
// - To add a game, copy one whole { ... }, block and paste it below the last one.
// - To remove a game, delete its whole { ... }, block.
// - Leave a line as "" and it won't show on the page.
// - Write text between the ` marks. It can run over several lines.

// The order here is the order people scroll through.
// Keep colours light or bright enough to read dark text on.
const GENRES = [
  { name: "roguelikes", colour: "#f47a20" },
  { name: "puzzle games", colour: "#f2c230" },
  { name: "shooter games", colour: "#ee7468" },
  { name: "survival games", colour: "#77b886" },
];

const MY_GAMES = [
  {
    genre: "roguelikes",
    title: "[Roguelike title]",
    itch: "", // full link, like "https://yourname.itch.io/your-game"
    image: "", // put a screenshot in the assets folder, then write "assets/my-game.jpg"
    description: `[Your description of the game.]`,
    myPart: `[What you built yourself.]`,
    madeWith: "Unity, C#",
    team: "[Solo]",
    time: "[6 weeks, 2026]",
    code: "", // optional GitHub link
  },
  {
    genre: "puzzle games",
    title: "[Puzzle game title]",
    itch: "",
    image: "",
    description: `[Your description of the game.]`,
    myPart: `[What you built yourself.]`,
    madeWith: "Unity, C#",
    team: "[Solo]",
    time: "[48-hour jam]",
    code: "",
  },
  {
    genre: "shooter games",
    title: "[Shooter title]",
    itch: "",
    image: "",
    description: `[Your description of the game.]`,
    myPart: `[What you built yourself.]`,
    madeWith: "Unity, C#",
    team: "[Solo]",
    time: "[2 weeks]",
    code: "",
  },
  {
    genre: "survival games",
    title: "[Survival game title]",
    itch: "",
    image: "",
    description: `[Your description of the game.]`,
    myPart: `[What you built yourself.]`,
    madeWith: "Unity, C#",
    team: "[Solo]",
    time: "[3 months]",
    code: "",
  },
];
