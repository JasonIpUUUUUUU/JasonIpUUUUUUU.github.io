// YOUR ROLES: what shows when someone picks a character in the Skills section.
//
// Add proof to each role using any of these. Leave them out if you don't need them.
//   tracks:  [{ title: "Boss theme", file: "assets/boss-theme.mp3" }],
//   images:  [{ file: "assets/concept-art.jpg", alt: "Describe the picture" }],
//   code:    `paste a short piece of C# here`,
//   writing: `paste a short piece of dialogue or story here`,
//   links:   [{ text: "See the project plan", url: "https://..." }],
//
// Until a role has some proof, its "placeholder" text shows in a grey box.

const MY_ROLES = [
  {
    name: "Team lead",
    icon: "lead",
    text: `I founded Scrap Games Ltd, where I'm team lead in a team of nine. [How you plan the work, run meetings and keep people unblocked.]`,
    placeholder: "Add a roadmap or task board screenshot",
  },
  {
    name: "Programmer",
    icon: "programmer",
    text: `I build games in Unity with C#. [The system you're proudest of and what was hard about it.]`,
    placeholder: "Add a code sample or gameplay clip",
  },
  {
    name: "Composer",
    icon: "composer",
    text: `I write music for games. [The styles you write in and the tools you use.]`,
    placeholder: "Add a track to play here",
  },
  {
    name: "Artist",
    icon: "artist",
    text: `I make game art. [The kind of art you make: pixel art, 3D models, UI...]`,
    placeholder: "Add some of your art",
  },
  {
    name: "Writer",
    icon: "writer",
    text: `I write for games. [Story, dialogue, worldbuilding, item descriptions...]`,
    placeholder: "Add a short piece of dialogue or story",
  },
];
