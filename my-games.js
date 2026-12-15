// YOUR GAMES: edit this file to add or change a game.
//
// - Each game appears under its genre. Copy the genre name exactly from GENRES.
// - A genre with no games is left off the page and out of the Games menu.
// - To add a game, copy one whole { ... }, block and paste it below the last one.
// - To remove a game, delete its whole { ... }, block.
// - Leave a line as "" and it won't show on the page.
// - Games with a genre that isn't in GENRES go under "more games" at the end.
// - For a picture, put it in the assets folder and write image: "assets/my-game.jpg".
//   imageSmall is optional: an 800-pixel-wide copy that loads faster on phones.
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
    title: "Non-Stop-Nun",
    itch: "https://kidsinatrenchcoat.itch.io/non-stop-nun",
    image: "assets/non-stop-nun.webp",
    description: `Break out of a prison with a revolver that never stops spinning. It cycles endlessly through different weapon modes as you fight your way to the jailor.`,
    myPart: `Led the programmers, artists and composers. I split up the work, handled merge conflicts and kept everyone on one shared vision.`,
    madeWith: "Unity, C#",
    team: "",
    time: "4 days, GMTK Game Jam 2025",
    code: "",
  },
  {
    genre: "puzzle games",
    title: "My Space Is Getting Invaded!!!",
    itch: "https://kidsinatrenchcoat.itch.io/my-space-is-getting-invaded",
    image: "assets/my-space-is-getting-invaded.webp",
    imageSmall: "assets/my-space-is-getting-invaded-small.webp",
    description: `A tower defence puzzle where you play the alien. Evil Dudeman just wants some sleep, so use your army to see off the invaders who keep waking him.`,
    myPart: `Pixel art and music, including the synthwave menu theme.`,
    madeWith: "Unity, C#",
    team: "",
    time: "Pixel Forge Mega Jam 2026",
    code: "",
  },
  {
    genre: "puzzle games",
    title: "Goldbullet",
    itch: "https://kidsinatrenchcoat.itch.io/goldbullet",
    image: "assets/goldbullet.webp",
    imageSmall: "assets/goldbullet-small.webp",
    description: `You're a sniper hired to clear out zombies that only golden bullets can kill. Take down as many as you can with as few shots as possible.`,
    myPart: ``,
    madeWith: "Unity, C#",
    team: "",
    time: "DC Code Club Jam",
    code: "",
  },
  {
    genre: "shooter games",
    title: "Exchange of Arms",
    itch: "https://kidsinatrenchcoat.itch.io/exchange-of-arms",
    image: "assets/exchange-of-arms.webp",
    imageSmall: "assets/exchange-of-arms-small.webp",
    description: `A boss rush shooter where you duel the world's strongest fighters, win items from them and finally face a deity.`,
    myPart: `Sole programmer. I also shared out work between the artists, led the composers and arranged playtesting.`,
    madeWith: "Unity, C#",
    team: "",
    time: "4 weeks, Boss Rush Jam 2024",
    code: "",
  },
  {
    genre: "survival games",
    title: "Do No Harm",
    itch: "https://kidsinatrenchcoat.itch.io/jammin",
    image: "assets/do-no-harm.webp",
    imageSmall: "assets/do-no-harm-small.webp",
    description: `An endless survival shooter where your bullets can't hurt anyone. Knock back the horde and keep your mercenaries alive with a healing crossbow.`,
    myPart: `Sole programmer. I built all the gameplay systems, led the artists and coordinated playtesting.`,
    madeWith: "Unity, C#",
    team: "",
    time: "2 weeks, My First Game Jam 2022",
    code: "",
  },
  {
    genre: "strategy games",
    title: "Diplomatic Dictation",
    itch: "https://kidsinatrenchcoat.itch.io/diplomatic-dictation",
    image: "assets/diplomatic-dictation.webp",
    imageSmall: "assets/diplomatic-dictation-small.webp",
    description: `You're a translator for politicians. Make what they say sound good, or lose your job and your life.`,
    myPart: `Sole programmer. I directed the team and kept the game in step with its story. It placed 4th in the jam.`,
    madeWith: "",
    team: "3 people",
    time: "3 days, UoM Game Jam 2023",
    code: "",
  },
  {
    genre: "strategy games",
    title: "Who's Your Lord",
    itch: "https://kidsinatrenchcoat.itch.io/ironmouse-vtuber-simulator",
    image: "assets/whos-your-lord.webp",
    imageSmall: "assets/whos-your-lord-small.webp",
    description: `You have 15 days of streaming to win enough followers for a presidential election in hell. Balance money, sleep and your sanity.`,
    myPart: `Sole programmer. I led an artist and a composer, and shaped the gameplay loop around the judging criteria. It placed 9th in the jam.`,
    madeWith: "Unity, C#",
    team: "3 people",
    time: "1 week, Mouse Jam 2023",
    code: "",
  },
];
