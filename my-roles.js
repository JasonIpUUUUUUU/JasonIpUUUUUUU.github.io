// YOUR ROLES: what shows when someone picks a character in the Skills section.
//
// Add proof to each role using any of these. Leave them out if you don't need them.
//   games:   ["Non-Stop-Nun"],   shows the cover. Use the exact title from my-games.js.
//   tracks:  [{ title: "Boss theme", file: "assets/boss-theme.mp3" }],
//   bandlab: [{ title: "Boss theme", id: "the part after revId= in the track's link" }],
//   images:  [{ file: "assets/concept-art.jpg", alt: "Describe the picture" }],
//   sprites: one picture with two animation frames, the second directly below the first.
//   code:    `paste a short piece of C# here`,
//   writing: `paste a short piece of dialogue or story here`,
//   links:   [{ text: "See the project plan", url: "https://..." }],
//
// A role with no proof yet just shows its text.

const MY_ROLES = [
  {
    name: "Team lead",
    icon: "lead",
    text: `I founded Scrap Games Ltd and lead a team of 10, using milestones, delegated tasks and biweekly meetings. I've also led artists, composers and programmers through five game jams, and I'm President of UCL's Game Development Society.`,
    games: ["Non-Stop-Nun", "Diplomatic Dictation"],
  },
  {
    name: "Programmer",
    icon: "programmer",
    text: `I build games in Unity with C#, and was the only programmer on four of my game jam games. I also use C++, C, Python, Java and Haskell.`,
    games: ["Exchange of Arms", "Who's Your Lord", "Do No Harm", "Diplomatic Dictation"],
    links: [
      { text: "See my code on GitHub", url: "https://github.com/JasonIpUUUUUUU" },
    ],
  },
  {
    name: "Composer",
    icon: "composer",
    text: `I write music for games, including the synthwave menu theme for My Space Is Getting Invaded!!! and a lo-fi track for Wizards at War.`,
    bandlab: [
      { title: "My Space Is Getting Invaded!!!: menu theme", id: "bd98ebe3-c5cd-4bf1-b17e-708ed93f8d1b" },
      { title: "Wizards at War: Ice cabin", id: "ae09b99b-f584-ef11-8474-6045bd375453" },
    ],
    links: [{ text: "Hear more on BandLab", url: "https://www.bandlab.com/gumboch" }],
  },
  {
    name: "Artist",
    icon: "artist",
    text: `I make simple pixel art, and animate using tweening and skeletal animation.`,
    sprites: {
      file: "assets/my-space-sprites.png",
      title: "Sprites for My Space Is Getting Invaded!!!",
      alt: "Animated pixel art: rockets, drones and probes above a row of aliens",
    },
    links: [{ text: "See them in the game", url: "https://kidsinatrenchcoat.itch.io/my-space-is-getting-invaded" }],
  },
  {
    name: "Social media manager",
    icon: "social",
    text: `I make and edit reels to promote my projects, including Scrapmancer.`,
    images: [{ file: "assets/scrapmancer-banner.webp", alt: "Scrapmancer banner with its Instagram, TikTok and X accounts" }],
    links: [
      { text: "Watch on YouTube", url: "https://www.youtube.com/@KidsInATrenchCoat" },
      { text: "Scrapmancer on Instagram", url: "https://www.instagram.com/scrapmancer_official/" },
    ],
  },
];
