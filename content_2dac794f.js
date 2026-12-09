/* Everything the page says lives here. */

window.SITE = {

  display: "zocey",
  name: "zocey",

  statement:
    "Roblox offset dumps, updated whenever the client builds. " +
    "Left here for whoever wants them.",

  /* `copy` makes the row a copy button, `href` a link. Order matters. */
  notes: [
    { label: "github", value: "@Zocey", href: "https://github.com/Zocey" },
    { label: "dumps", value: "every page", href: "dumps.html" },
    { label: "offsets", value: "dashboard", href: "offsets.html" }
  ],

  /* Two different pictures are picked per visit, one per edge. Add a path to grow the pool. */
  art: {
    pool: [
      "assets/art-left.png?v=16",
      "assets/art-right.png?v=16",
      "assets/megumin-4.webp?v=1",
      "assets/megumin-5.webp?v=1",
      "assets/megumin-6.webp?v=1",
      "assets/megumin-7.webp?v=1"
    ]
  },

  /* One is picked per visit and can be dragged anywhere. Add a path for more moods. */
  mascot: {
    pool: [
      "assets/chomusuke-1.webp?v=1",
      "assets/chomusuke-2.webp?v=1"
    ]
  }
};
