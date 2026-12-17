export type WordGroup = {
  description: string;
  className?: string;
  // The single anchor word shown in the spoiler-light Hint window.
  hint: string;
  words: string[];
};

export interface GameData {
  words: string[];
  groups: WordGroup[];
}

// Each puzzle contains 16 words split into four groups of four.
export const gameDataSets: GameData[] = [
  {
    words: [
      "PLANT", "SEED", "WATER", "WEED",
      "OLIVE", "FOREST", "LIME", "MINT",
      "BAT", "MALLET", "RACKET", "STICK",
      "EAR", "KETTLE", "OIL", "STEEL",
    ],
    groups: [
      {
        description: "GARDENING NOUNS/VERBS",
        className: "easy",
        hint: "PLANT",
        words: ["PLANT", "SEED", "WATER", "WEED"],
      },
      {
        description: "SHADES OF GREEN",
        className: "medium",
        hint: "MINT",
        words: ["OLIVE", "FOREST", "LIME", "MINT"],
      },
      {
        description: "USED TO HIT A BALL IN SPORTS",
        className: "hard",
        hint: "RACKET",
        words: ["BAT", "MALLET", "RACKET", "STICK"],
      },
      {
        description: "WORDS BEFORE “DRUM”",
        className: "tricky",
        hint: "STEEL",
        words: ["EAR", "KETTLE", "OIL", "STEEL"],
      },
    ],
  },
  {
    words: [
      "BRICK", "CHERRY", "ROSE", "RUBY",
      "BARRIER", "CONE", "FLAG", "FLARE",
      "BLEW", "CHORAL", "READ", "ROWS",
      "CLUE", "FROWN", "MELLOW", "PREEN",
    ],
    groups: [
      {
        description: "SHADES OF RED",
        className: "easy",
        hint: "BRICK",
        words: ["BRICK", "CHERRY", "ROSE", "RUBY"],
      },
      {
        description: "USED TO REDIRECT TRAFFIC",
        className: "medium",
        hint: "FLARE",
        words: ["BARRIER", "CONE", "FLAG", "FLARE"],
      },
      {
        description: "COLOR HOMOPHONES",
        className: "hard",
        hint: "CHORAL",
        words: ["BLEW", "CHORAL", "READ", "ROWS"],
      },
      {
        description: "COLORS WITH THEIR FIRST LETTERS CHANGED",
        className: "tricky",
        hint: "PREEN",
        words: ["CLUE", "FROWN", "MELLOW", "PREEN"],
      },
    ],
  },
  {
    words: [
      "BEIGE", "CAMEL", "KHAKI", "TAN",
      "KINDLING", "LOG", "MATCH", "TINDER",
      "CHOIR", "FIRE", "LIAR", "FRYER",
      "CHOKE", "MIST", "TEAR", "WELL",
    ],
    groups: [
      {
        description: "YELLOW-BROWN SHADES",
        className: "easy",
        hint: "CAMEL",
        words: ["BEIGE", "CAMEL", "KHAKI", "TAN"],
      },
      {
        description: "USED IN BUILDING A FIRE",
        className: "medium",
        hint: "TINDER",
        words: ["KINDLING", "LOG", "MATCH", "TINDER"],
      },
      {
        description: "RHYMES",
        className: "hard",
        hint: "FRYER",
        words: ["CHOIR", "FIRE", "LIAR", "FRYER"],
      },
      {
        description: "START TO CRY, WITH “UP”",
        className: "tricky",
        hint: "CHOKE",
        words: ["CHOKE", "MIST", "TEAR", "WELL"],
      },
    ],
  },
  {
    words: [
      "CHOCK", "JACK", "TIRE", "WRENCH",
      "EON", "ETHER", "NET", "TOW",
      "MOO", "NEW", "PIE", "ROW",
      "CAT", "EDITOR", "PASTE", "THAT",
    ],
    groups: [
      {
        description: "USED TO FIX A FLAT",
        className: "easy",
        hint: "CHOCK",
        words: ["CHOCK", "JACK", "TIRE", "WRENCH"],
      },
      {
        description: "NUMBER ANAGRAMS",
        className: "medium",
        hint: "ETHER",
        words: ["EON", "ETHER", "NET", "TOW"],
      },
      {
        description: "HOMOPHONES OF GREEK LETTERS",
        className: "hard",
        hint: "PIE",
        words: ["MOO", "NEW", "PIE", "ROW"],
      },
      {
        description: "WORDS AFTER “COPY”",
        className: "tricky",
        hint: "EDITOR",
        words: ["CAT", "EDITOR", "PASTE", "THAT"],
      },
    ],
  },
  {
    words: [
      "BUCKLE", "BUTTON", "SNAP", "ZIP",
      "MICROSCOPE", "SLIDE", "SPECIMEN", "STAIN",
      "CAN", "HABIT", "HORNETS’ NEST", "TIRES",
      "AARDVARK", "EERIE", "LLAMA", "OOZE",
    ],
    groups: [
      {
        description: "FASTENING VERBS",
        className: "easy",
        hint: "ZIP",
        words: ["BUCKLE", "BUTTON", "SNAP", "ZIP"],
      },
      {
        description: "USED TO VIEW A BIOLOGICAL SAMPLE",
        className: "medium",
        hint: "SPECIMEN",
        words: ["MICROSCOPE", "SLIDE", "SPECIMEN", "STAIN"],
      },
      {
        description: "PROVERBIAL THINGS TO KICK",
        className: "hard",
        hint: "HABIT",
        words: ["CAN", "HABIT", "HORNETS’ NEST", "TIRES"],
      },
      {
        description: "BEGINNING WITH DOUBLE LETTERS",
        className: "tricky",
        hint: "AARDVARK",
        words: ["AARDVARK", "EERIE", "LLAMA", "OOZE"],
      },
    ],
  },
  {
    words: [
      "DODGE", "HIDE", "HOP", "TAG",
      "EBONY", "JET", "ONYX", "RAVEN",
      "EWE", "U", "YEW", "YOU",
      "BRAZIL", "BUTTER", "DOUGH", "PINE",
    ],
    groups: [
      {
        description: "PLAYGROUND VERBS",
        className: "easy",
        hint: "DODGE",
        words: ["DODGE", "HIDE", "HOP", "TAG"],
      },
      {
        description: "SHADES OF BLACK",
        className: "medium",
        hint: "ONYX",
        words: ["EBONY", "JET", "ONYX", "RAVEN"],
      },
      {
        description: "HOMOPHONES",
        className: "hard",
        hint: "YOU",
        words: ["EWE", "U", "YEW", "YOU"],
      },
      {
        description: "WORDS BEFORE “NUT”",
        className: "tricky",
        hint: "BRAZIL",
        words: ["BRAZIL", "BUTTER", "DOUGH", "PINE"],
      },
    ],
  },
];
