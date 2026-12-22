// THE READING PROGRAM. This is the only file you need to change to edit books, dates and questions.
// The app and the iPhone widget both read it. GUIDE.md explains each part, with examples to copy.
// Three rules: keep every comma and quote mark, never reuse an id, and never change the order of a book's parts (add new ones at the end).

window.PROGRAM = {

// ---------------------------------------------------------------- the warm-up
warmup: { id: "w", name: "the warm-up", start: "2026-12-22", days: 13,
  read: { warburton: "all" },
  question: "Warm up with a few short chapters, then Plato" },

// ---------------------------------------------------------------- the years
// days: how long a reading lasts. Leave it out for the usual 14.
// read: "all", or a list of parts, spelled as they are under books below.
years: [

{ year: 2027, name: "foundations", terms: [

  { name: "Argument", start: "2027-01-04", readings: [
    { id: "b0", name: "Meno",
      read: { meno: "all", carroll: "all" },
      question: "What does Socrates do to Meno’s first definition of virtue?" },
    { id: "b1", name: "Republic 1, 2",
      read: { republic: ["Book 1", "Book 2"] },
      question: "Is justice only what suits the strong?" },
    { id: "b2", name: "Republic 5 to 7",
      read: { republic: ["Book 5", "Book 6", "Book 7"] },
      question: "Why should philosophers rule? Would you let them?" },
    { id: "b3", name: "Ethics",
      read: { ethics: "all" },
      question: "Can you become good by practicing, as you would with a craft?" },
    { id: "b4", name: "Logic",
      read: { copi: "all" },
      question: "Find three arguments in the news. Which one fails, and why?" },
    { id: "b5", name: "Politics",
      read: { politics: "all" },
      question: "Essay: can virtue be taught? Compare Plato and Aristotle" },
  ]},

  { name: "The moderns", start: "2027-04-05", readings: [
    { id: "b6", name: "Descartes",
      read: { descartes: "all" },
      question: "What survives the doubt, and why that?" },
    { id: "b7", name: "Hobbes",
      read: { hobbes: "all" },
      question: "Why would anyone agree to an absolute ruler?" },
    { id: "b8", name: "Locke",
      read: { locke: "all" },
      question: "How does Locke get from labor to property?" },
    { id: "b9", name: "Hume",
      read: { hume: "all" },
      question: "What makes you expect the sun to rise tomorrow?" },
    { id: "b10", name: "Rousseau",
      read: { rousseau: "all" },
      question: "Where does Rousseau place the start of inequality, and is that a historical claim?" },
    { id: "b11", name: "Social Contract",
      read: { contract: "all" },
      question: "Essay: what is the “state of nature” for in Hobbes, Locke and Rousseau?" },
  ]},

  { name: "Revolutions", start: "2027-07-05", readings: [
    { id: "b12", name: "Doyle",
      read: { doyle: "all" },
      question: "Which cause of 1789 does Doyle find most convincing?" },
    { id: "b13", name: "Hobsbawm",
      read: { hobsbawm: "all", sieyes: "all" },
      question: "Was it a bourgeois revolution?" },
    { id: "b14", name: "Gouges, Burke",
      read: { rights: "all", gouges: "all", burke: "all" },
      question: "What does Burke fear, and what does Gouges say was left out?" },
    { id: "b15", name: "C. L. R. James",
      read: { james: "all" },
      question: "How did events in Paris and Saint-Domingue push each other along?" },
    { id: "b16", name: "Tocqueville",
      read: { tocqueville: "all" },
      question: "What did the Revolution keep from the old regime?" },
    { id: "b17", name: "Kant",
      read: { kant: "all" },
      question: "Essay: was it a revolution of ideas or of classes?" },
  ]},

  { name: "Language", start: "2027-10-04", readings: [
    { id: "b18", name: "Fiorin",
      read: { fiorin: ["Linguagem, língua, linguística", "A língua como objeto da linguística"] },
      question: "What makes linguistics different from grammar at school?" },
    { id: "b19", name: "Saussure",
      read: { fiorin: ["Teoria dos signos"], saussure: "all" },
      question: "Why is the sign arbitrary? Test the claim on a typeface or a logo" },
    { id: "b20", name: "Sounds",
      read: { fiorin2: ["Fonética", "Fonologia"] },
      question: "Which sounds separate your Portuguese from another accent?" },
    { id: "b21", name: "Words",
      read: { fiorin2: ["Morfologia"] },
      question: "Take apart five long words from your own work" },
    { id: "b22", name: "Chomsky",
      read: { fiorin: ["A competência linguística"] },
      question: "What do children know that nobody taught them?" },
    { id: "b23", name: "Baker",
      read: { baker: "all" },
      question: "Essay: is a language a social system or something in the head?" },
  ]},
]},

// an outline: it shows on the shelf but has no dates yet. GUIDE.md shows how to turn it into a real year
{ year: 2028, name: "Kant and Hegel", terms: [
  { name: "Ethics", outline: ["Mill, 1 and 2", "Mill, 4 and 5", "Groundwork 1", "Groundwork 2", "Wollstonecraft", "Nietzsche"] },
  { name: "Kant", outline: ["Prolegomena", "Mathematics", "The Critique", "World history", "Pinkard", "Singer on Hegel"] },
  { name: "Hegel", outline: ["On history", "Sense-Certainty", "Lord, bondsman", "Hegel and Haiti", "On right", "Aesthetics"] },
  { name: "Meaning", outline: ["Sentences", "Semantics", "Language, society", "Jakobson", "Barthes", "A poster essay"] },
]},

// an outline: it shows on the shelf but has no dates yet. GUIDE.md shows how to turn it into a real year
{ year: 2029, name: "Marx and the wider world", terms: [
  { name: "Marx", outline: ["The Manifesto", "1844, Feuerbach", "Capital, ch. 1", "Manufacture", "Accumulation", "Lukács"] },
  { name: "1848 to 1914", outline: ["The June Days", "The Brumaire", "The Commune", "Kristin Ross", "Hobsbawm", "Lenin on empire"] },
  { name: "China", outline: ["Analects", "Mozi, Mencius", "Laozi", "Zhuangzi", "Xunzi, Han Fei", "Ban Zhao"] },
  { name: "Brazil", outline: ["Caio Prado", "Raízes 1, 2", "Raízes 4, 5", "Nabuco", "Viotti da Costa", "Celso Furtado"] },
]},

// an outline: it shows on the shelf but has no dates yet. GUIDE.md shows how to turn it into a real year
{ year: 2030, name: "Russia, and a long essay", terms: [
  { name: "The empire", outline: ["1801 to 1855", "Herzen", "Turgenev", "Reform", "Chekhov", "Trotsky"] },
  { name: "1917", outline: ["Fitzpatrick 1 to 3", "Lenin, Luxemburg", "Fitzpatrick 4 to 6", "Sofia Petrovna", "Volochinov", "Kołakowski"] },
  { name: "Critics", outline: ["Du Bois", "Arendt", "Ambedkar", "Fanon", "Foucault", "Hegel again"] },
  { name: "Long essay", outline: ["A question", "Reading", "More reading", "First draft", "Rewrite", "Finish"] },
]},
],

// ---------------------------------------------------------------- the books
// With parts, you tick them off. Without parts, you track a percentage.
books: {
  warburton: { title: "A Little History of Philosophy", author: "Nigel Warburton",
    parts: ["Socrates and Plato", "Rousseau", "Kant", "Hegel", "Marx"] },
  meno: { title: "Meno", author: "Plato" },
  carroll: { title: "What the Tortoise Said to Achilles", author: "Lewis Carroll",
    parts: ["The dialogue"] },
  republic: { title: "Republic", author: "Plato",
    parts: ["Book 1", "Book 2", "Book 5", "Book 6", "Book 7"] },
  ethics: { title: "Nicomachean Ethics", author: "Aristotle",
    parts: ["Book 1", "Book 2"] },
  copi: { title: "Introdução à lógica", author: "Irving Copi",
    parts: ["Chapter 1", "Informal fallacies"] },
  politics: { title: "Politics", author: "Aristotle",
    parts: ["Book 1"] },
  descartes: { title: "Meditations", author: "Descartes",
    parts: ["First", "Second"] },
  hobbes: { title: "Leviathan", author: "Hobbes",
    parts: ["Chapter 13", "Chapter 14", "Chapter 15", "Chapter 16", "Chapter 17", "Chapter 18"] },
  locke: { title: "Second Treatise", author: "Locke",
    parts: ["Chapter 2", "Chapter 3", "Chapter 4", "Chapter 5", "Chapter 8", "Chapter 9"] },
  hume: { title: "Enquiry Concerning Human Understanding", author: "Hume",
    parts: ["Section 2", "Section 3", "Section 4", "Section 5"] },
  rousseau: { title: "Discourse on Inequality", author: "Rousseau" },
  contract: { title: "The Social Contract", author: "Rousseau",
    parts: ["Book 1", "Book 2"] },
  doyle: { title: "The French Revolution", author: "William Doyle" },
  hobsbawm: { title: "The Age of Revolution", author: "Hobsbawm",
    parts: ["Chapter 1", "Chapter 3"] },
  sieyes: { title: "What Is the Third Estate?", author: "Sieyès",
    parts: ["Chapter 1"] },
  rights: { title: "Declaration of the Rights of Man", author: "National Assembly, 1789",
    parts: ["The declaration"] },
  gouges: { title: "Declaration of the Rights of Woman", author: "Olympe de Gouges",
    parts: ["The declaration"] },
  burke: { title: "Reflections on the Revolution in France", author: "Burke",
    parts: ["An extract"] },
  james: { title: "The Black Jacobins", author: "C. L. R. James",
    parts: ["Chapter 1", "Chapter 4", "Chapter 5"] },
  tocqueville: { title: "The Old Regime and the Revolution", author: "Tocqueville",
    parts: ["Part 3, ch. 1", "Part 3, ch. 4", "Part 3, ch. 8"] },
  kant: { title: "What Is Enlightenment?", author: "Kant",
    parts: ["The essay"] },
  fiorin: { title: "Introdução à linguística I", author: "José Luiz Fiorin, ed.",
    parts: ["Linguagem, língua, linguística", "A língua como objeto da linguística", "Teoria dos signos", "A competência linguística"] },
  saussure: { title: "Course in General Linguistics", author: "Saussure",
    parts: ["The nature of the sign", "Linguistic value"] },
  fiorin2: { title: "Introdução à linguística II", author: "José Luiz Fiorin, ed.",
    parts: ["Fonética", "Fonologia", "Morfologia"] },
  baker: { title: "The Atoms of Language", author: "Mark Baker",
    parts: ["Chapter 1", "Chapter 2"] },
},

// ---------------------------------------------------------------- the stash
stash: [
{ group: "Philosophy", books: {
  xmeditations: { title: "Meditations, the rest", author: "Descartes", when: "after term 2" },
  xdialogues: { title: "Dialogues Concerning Natural Religion", author: "Hume", when: "after term 2" },
  xhalbach: { title: "The Logic Manual", author: "Volker Halbach", when: "after term 1" },
  xbeiser: { title: "The Fate of Reason", author: "Frederick Beiser", when: "2028" },
  xphen: { title: "Phenomenology: Perception and the preface", author: "Hegel", when: "2028" },
  xlogic: { title: "The Logic", author: "Hegel", when: "2028" },
  xgrundrisse: { title: "Grundrisse, selections", author: "Marx", when: "2029" },
  xlukacs: { title: "History and Class Consciousness", author: "Lukács", when: "2029" },
}},
{ group: "Linguistics", books: {
  xadger: { title: "Language Unlimited", author: "David Adger", when: "after term 4" },
  xsaussure: { title: "Course in General Linguistics, all of it", author: "Saussure", when: "after term 4" },
  xtallerman: { title: "Understanding Syntax", author: "Maggie Tallerman", when: "2028" },
  xmeyerhoff: { title: "Introducing Sociolinguistics", author: "Miriam Meyerhoff", when: "2028" },
}},
{ group: "France and Haiti", books: {
  xdarnton: { title: "The Great Cat Massacre", author: "Robert Darnton", when: "any time" },
  xpopkin: { title: "A Concise History of the Haitian Revolution", author: "Jeremy Popkin", when: "after term 3" },
  xdubois: { title: "Avengers of the New World", author: "Laurent Dubois", when: "after term 3" },
  xlefebvre: { title: "The Coming of the French Revolution", author: "Georges Lefebvre", when: "after term 3" },
  xmcphee: { title: "The French Revolution, 1789–1799", author: "Peter McPhee", when: "after term 3" },
}},
{ group: "Brazil", books: {
  xprado: { title: "Formação do Brasil contemporâneo", author: "Caio Prado Júnior", when: "2029" },
  xnovais: { title: "Portugal e Brasil na crise do antigo sistema colonial", author: "Fernando Novais", when: "2029" },
}},
{ group: "Russia", books: {
  xfitz: { title: "Everyday Stalinism", author: "Sheila Fitzpatrick", when: "2030" },
  xkotkin: { title: "Magnetic Mountain, selections", author: "Stephen Kotkin", when: "2030" },
}},
{ group: "Radicals from rich families", books: {
  xhunt: { title: "The Frock-Coated Communist", author: "Tristram Hunt, on Engels", when: "any time" },
  xkrop: { title: "Memoirs of a Revolutionist", author: "Kropotkin", when: "any time" },
  xleopard: { title: "The Leopard, a film", author: "Visconti", when: "any time",
    parts: ["Watched"] },
}},
],

};
