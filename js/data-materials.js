/* TEACHING MATERIALS — add new resources here.
   To add one: copy a whole { ... } block (from "{" to "}"), paste it after the last entry,
   put a comma between blocks, and change the values.
   - id:          short unique name, no spaces
   - schoolYears: any of "1º ESO","2º ESO","3º ESO","4º ESO","1º Bachillerato","2º Bachillerato"
   - topics:      e.g. "Speaking","AI & Ethics","Sustainability","Culture & Media"
   - grammar:     grammar or activity focus, e.g. "Games & Fillers","Conditionals","Passive Voice","Modal Verbs"
   - format:      e.g. "Web App","PDF Worksheet" ("Web App" gives a "Launch App ↗" button, anything else "Open Resource")
   - description: one or two sentences
   - url:         full link to the resource
   New topics and grammar tags become filters automatically. */
const MATERIALS_DATA = [
  {
    id: "exit-doors",
    title: "Exit Doors",
    schoolYears: ["1º ESO", "2º ESO", "3º ESO", "4º ESO", "1º Bachillerato", "2º Bachillerato"],
    topics: ["Speaking"],
    grammar: ["Games & Fillers"],
    format: "Web App",
    description: "Ever found yourself with some spare minutes at the end of the class? Wanna practise some hands-on speaking tasks? Knock on these doors!",
    url: "https://sergioreygodoy-edu.github.io/exitdoors/"
  },
  {
    id: "warmer-things",
    title: "Warmer Things",
    schoolYears: ["1º ESO", "2º ESO", "3º ESO", "4º ESO"],
    topics: ["Speaking"],
    grammar: ["Games & Fillers"],
    format: "Web App",
    description: "Wanna warm up with some in-class discussions? Find out what these odd gadgets are capable of!",
    url: "https://sergioreygodoy-edu.github.io/warmerthings/"
  },
  {
    id: "the-scribes-lair",
    title: "The Scribe's Lair",
    schoolYears: ["3º ESO", "4º ESO", "1º Bachillerato", "2º Bachillerato"],
    topics: ["Writing"],
    grammar: ["Training"],
    format: "Web App",
    description: "Explore the scribe's lair and find some challenges for your writing. How far will you go?",
    url: "https://sergioreygodoy-edu.github.io/thewriterslair/"
  },
  {
    id: "selectividad-word-finder",
    title: "PAU Vocabulary Trainer",
    schoolYears: ["1º Bachillerato", "2º Bachillerato"],
    topics: ["Vocabulary"],
    grammar: ["Training"],
    format: "Web App",
    description: "Finding words within a text may be hard. Use real EBAU texts with interactive exercises.",
    url: "https://sergioreygodoy-edu.github.io/wordfindertrainer/"
  }
];
