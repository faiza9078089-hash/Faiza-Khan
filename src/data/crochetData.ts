export type StitchId = 'ch' | 'sl-st' | 'sc' | 'hdc' | 'dc' | 'tr';

export type StepDiagramKind =
  | 'slip-knot'
  | 'yarn-over'
  | 'yarn-over-twice'
  | 'insert-hook'
  | 'pull-up-loop'
  | 'pull-through-1'
  | 'pull-through-slst'
  | 'pull-through-all'
  | 'pull-through-partial'
  | 'repeat-chain';

export interface StitchStep {
  title: string;
  instruction: string;
  diagramKind: StepDiagramKind;
  loopsOnHook: number;
  yarnOverCount: number;
  pullCount?: number;
  hookInserted: boolean;
  actionHint: string;
}

export interface StitchItem {
  id: StitchId;
  order: number;
  name: string;
  shortName: string;
  abbreviation: string;
  ukEquivalent: string;
  difficulty: 'Beginner' | 'Beginner to Intermediate';
  category: 'foundation' | 'fabric';
  turningChain: string;
  relativeHeight: number;
  fabricFeel: string;
  oneLineSummary: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  accentHex: string;
  steps: StitchStep[];
  tips: string[];
  commonMistake: string;
  greatFor: string;
}

export interface AbbreviationEntry {
  abbr: string;
  fullName: string;
  category: 'Basic Stitch' | 'Pattern Term' | 'Action';
  meaning: string;
}

export const STITCHES: StitchItem[] = [
  {
    id: 'ch',
    order: 1,
    name: 'Chain Stitch',
    shortName: 'Chain',
    abbreviation: 'ch',
    ukEquivalent: 'Chain (ch)',
    difficulty: 'Beginner',
    category: 'foundation',
    turningChain: 'Foundation row',
    relativeHeight: 1,
    fabricFeel: 'Braided cord of connected loops',
    oneLineSummary:
      'Connected loops that form the starting foundation of almost every crochet project.',
    description:
      'The chain stitch is usually the first stitch beginners learn. It creates a series of connected loops and is commonly used to start crochet projects.',
    imageUrl: '/src/assets/images/stitch_chain_single_1797388890766.jpg',
    imageAlt:
      'Close-up overhead photograph of a single narrow horizontal dusty pink crochet chain (ch) of connected V-shaped loops ending on a wooden crochet hook on cream linen.',
    accentHex: '#E8B7B2',
    steps: [
      {
        title: 'Start with a slip knot',
        instruction: 'Make a slip knot and place it on your crochet hook.',
        diagramKind: 'slip-knot',
        loopsOnHook: 1,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Pull both ends gently so 1 snug loop sits on the hook',
      },
      {
        title: 'Yarn over',
        instruction: 'Wrap the yarn over the hook from back to front.',
        diagramKind: 'yarn-over',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: false,
        actionHint: 'Follow the curved arrow: bring working yarn from back to front over the hook',
      },
      {
        title: 'Pull through',
        instruction: 'Pull the yarn through the loop already on the hook.',
        diagramKind: 'pull-through-1',
        loopsOnHook: 1,
        yarnOverCount: 0,
        pullCount: 1,
        hookInserted: false,
        actionHint: 'Catch the wrapped yarn in the hook tip and slide it left through the loop',
      },
      {
        title: 'Repeat along the row',
        instruction:
          'Repeat steps 2 and 3 to create a chain of the length your pattern asks for.',
        diagramKind: 'repeat-chain',
        loopsOnHook: 1,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Each pull-through adds 1 neat V-shaped chain loop to your cord',
      },
    ],
    tips: [
      'Keep your tension relaxed so your hook can slide easily into the chains on your next row.',
      'Count the V-shapes on the front of the chain, never counting the loop currently on your hook.',
    ],
    commonMistake:
      'Pulling chains too tight makes it frustrating to insert your hook later. Try sizing up your hook by 0.5 mm just for your starting chain if it feels stiff.',
    greatFor: 'Starting rows, bag straps, friendship bracelets, and simple ties',
  },
  {
    id: 'sl-st',
    order: 2,
    name: 'Slip Stitch',
    shortName: 'Slip Stitch',
    abbreviation: 'sl st',
    ukEquivalent: 'Slip Stitch (sl st)',
    difficulty: 'Beginner',
    category: 'foundation',
    turningChain: '1 ch (optional)',
    relativeHeight: 1.2,
    fabricFeel: 'Flat, neat, almost zero height',
    oneLineSummary:
      'A flat, low-profile stitch used to join rounds and tidy up edges.',
    description:
      'The slip stitch is a small stitch mainly used to join stitches together or move across a row without adding much height.',
    imageUrl: '/src/assets/images/stitch_slip_stitch_v3_1797392638435.jpg',
    imageAlt:
      'Close-up macro photograph of a flat, thin dusty pink slip stitch (sl st) seam worked flush along the top of a cream single crochet swatch with a wooden crochet hook.',
    accentHex: '#B9C7B0',
    steps: [
      {
        title: 'Insert the hook',
        instruction:
          'Insert your hook into the stitch where you want to join or move.',
        diagramKind: 'insert-hook',
        loopsOnHook: 1,
        yarnOverCount: 0,
        hookInserted: true,
        actionHint: 'Follow the arrow to slide the hook tip under both top loops (the V) of the stitch',
      },
      {
        title: 'Yarn over',
        instruction: 'Wrap the yarn over the hook from back to front.',
        diagramKind: 'yarn-over',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: true,
        actionHint: 'Drape the working yarn over the hook tip while it sits inside the stitch',
      },
      {
        title: 'Pull through everything',
        instruction:
          'Pull the yarn through the stitch and the loop already on your hook in one smooth motion.',
        diagramKind: 'pull-through-slst',
        loopsOnHook: 1,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'One continuous pull brings the yarn out of the stitch AND through the loop on your hook',
      },
    ],
    tips: [
      'Keep your wrist relaxed—pulling through two loops at once gets effortless once you tilt the hook slightly downward.',
      'Slip stitches are great for joining the end of a round into a seamless circle.',
    ],
    commonMistake:
      'Confusing a slip stitch with a single crochet. Remember: in a slip stitch, you only yarn over once and pull straight through everything on your hook.',
    greatFor:
      'Joining circles, finishing borders cleanly, and moving across stitches silently',
  },
  {
    id: 'sc',
    order: 3,
    name: 'Single Crochet',
    shortName: 'Single Crochet',
    abbreviation: 'sc',
    ukEquivalent: 'Double Crochet (dc)',
    difficulty: 'Beginner',
    category: 'fabric',
    turningChain: '1 ch',
    relativeHeight: 2,
    fabricFeel: 'Firm, dense, and structured',
    oneLineSummary:
      'A short, sturdy stitch that builds neat, solid fabric with tiny gaps.',
    description:
      'Single crochet is a short and compact stitch that creates a firm and neat fabric. It is one of the most commonly used crochet stitches.',
    imageUrl: '/src/assets/images/stitch_single_crochet_1797388385119.jpg',
    imageAlt:
      'Close-up photograph of a square sage green single crochet swatch showing tight, neat rows beside a wooden crochet hook on cream linen.',
    accentHex: '#B9C7B0',
    steps: [
      {
        title: 'Insert the hook',
        instruction: 'Insert the hook into the stitch.',
        diagramKind: 'insert-hook',
        loopsOnHook: 1,
        yarnOverCount: 0,
        hookInserted: true,
        actionHint: 'Push the hook tip forward under the top V of the stitch below',
      },
      {
        title: 'Yarn over and pull up a loop',
        instruction: 'Yarn over and pull up a loop through the stitch.',
        diagramKind: 'pull-up-loop',
        loopsOnHook: 2,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Catch the yarn and pull it back up so you now have 2 loops on your hook',
      },
      {
        title: 'Yarn over again',
        instruction: 'Yarn over again with your working yarn.',
        diagramKind: 'yarn-over',
        loopsOnHook: 2,
        yarnOverCount: 1,
        hookInserted: false,
        actionHint: 'Wrap working yarn over the hook in front of your 2 loops',
      },
      {
        title: 'Pull through both loops',
        instruction:
          'Pull through both loops on the hook to finish the stitch.',
        diagramKind: 'pull-through-all',
        loopsOnHook: 2,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Draw that wrapped yarn through BOTH loops on your hook, leaving 1 loop',
      },
    ],
    tips: [
      'When turning to a new row of single crochet, chain 1 first so your edges stay straight and even.',
      'Because single crochet has almost no gaps, it is the go-to stitch for stuffed toys (amigurumi) and coasters.',
    ],
    commonMistake:
      'Accidentally skipping the very last stitch of a row, which makes your rectangle shrink into a triangle. Count your stitches at the end of each row!',
    greatFor: 'Coasters, dishcloths, tote bags, and cute amigurumi plushies',
  },
  {
    id: 'hdc',
    order: 4,
    name: 'Half Double Crochet',
    shortName: 'Half Double',
    abbreviation: 'hdc',
    ukEquivalent: 'Half Treble (htr)',
    difficulty: 'Beginner',
    category: 'fabric',
    turningChain: '2 ch',
    relativeHeight: 3,
    fabricFeel: 'Soft, squishy, and gently textured',
    oneLineSummary:
      'A medium-height stitch that creates soft, cozy fabric with even rows.',
    description:
      'Half double crochet is slightly taller than single crochet but shorter than double crochet. It creates a soft and moderately textured fabric.',
    imageUrl: '/src/assets/images/stitch_half_double_crochet_v3_1797392638929.jpg',
    imageAlt:
      'Close-up photograph of a pastel lavender Half Double Crochet (hdc) swatch showing medium-height three-strand vertical stitch posts and subtle horizontal third-loop lines between rows beside a wooden hook.',
    accentHex: '#DCD4EF',
    steps: [
      {
        title: 'Yarn over first',
        instruction: 'Yarn over before inserting your hook.',
        diagramKind: 'yarn-over',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: false,
        actionHint: 'Wrap yarn over your hook BEFORE going into the stitch',
      },
      {
        title: 'Insert the hook',
        instruction: 'Insert your hook into the stitch.',
        diagramKind: 'insert-hook',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: true,
        actionHint: 'Keep that yarn wrap on the hook as you slide the tip under the top V',
      },
      {
        title: 'Yarn over and pull up a loop',
        instruction: 'Yarn over and pull up a loop.',
        diagramKind: 'pull-up-loop',
        loopsOnHook: 3,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Pull yarn back out of the stitch—count 3 loops lined up on your hook',
      },
      {
        title: 'Yarn over again',
        instruction: 'Yarn over again.',
        diagramKind: 'yarn-over',
        loopsOnHook: 3,
        yarnOverCount: 1,
        hookInserted: false,
        actionHint: 'Wrap yarn over once more before closing the stitch',
      },
      {
        title: 'Pull through all three loops',
        instruction:
          'Pull through all three loops on the hook in one smooth pull.',
        diagramKind: 'pull-through-all',
        loopsOnHook: 3,
        yarnOverCount: 0,
        pullCount: 3,
        hookInserted: false,
        actionHint: 'Slide the hook left through ALL 3 loops at once to finish with 1 loop',
      },
    ],
    tips: [
      'Give the three loops on your hook a tiny bit of breathing room so your hook slides smoothly through all three without catching.',
      'Point the hook head slightly downward as you pull through all three loops so it glides cleanly.',
    ],
    commonMistake:
      'Pulling through only two loops instead of all three, which turns the stitch into a double crochet by accident.',
    greatFor: 'Beanies, winter headbands, baby blankets, and cozy sweaters',
  },
  {
    id: 'dc',
    order: 5,
    name: 'Double Crochet',
    shortName: 'Double Crochet',
    abbreviation: 'dc',
    ukEquivalent: 'Treble Crochet (tr)',
    difficulty: 'Beginner',
    category: 'fabric',
    turningChain: '3 ch',
    relativeHeight: 4,
    fabricFeel: 'Light, drapey, and quick to grow',
    oneLineSummary:
      'A taller classic stitch that works up fast into soft, flexible fabric.',
    description:
      'Double crochet is a taller stitch that creates a lighter and more flexible fabric. It is widely used in blankets, scarves and many other crochet projects.',
    imageUrl: '/src/assets/images/stitch_double_crochet_1797388387412.jpg',
    imageAlt:
      'Close-up photograph of a dusty pink double crochet swatch showing tall vertical stitch posts with subtle airy spacing beside a walnut crochet hook.',
    accentHex: '#E8B7B2',
    steps: [
      {
        title: 'Yarn over',
        instruction: 'Yarn over before inserting the hook.',
        diagramKind: 'yarn-over',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: false,
        actionHint: 'Wrap working yarn once over the hook from back to front',
      },
      {
        title: 'Insert the hook',
        instruction: 'Insert the hook into the stitch.',
        diagramKind: 'insert-hook',
        loopsOnHook: 1,
        yarnOverCount: 1,
        hookInserted: true,
        actionHint: 'Slide the hook under both top loops of the target stitch',
      },
      {
        title: 'Yarn over and pull up a loop',
        instruction: 'Yarn over and pull up a loop.',
        diagramKind: 'pull-up-loop',
        loopsOnHook: 3,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Pull a fresh loop back through so 3 loops sit evenly on the hook',
      },
      {
        title: 'Pull through first two loops',
        instruction:
          'Yarn over and pull through the first two loops on your hook.',
        diagramKind: 'pull-through-partial',
        loopsOnHook: 3,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Pull through ONLY the front 2 loops—2 loops stay on your hook',
      },
      {
        title: 'Pull through remaining two loops',
        instruction:
          'Yarn over again and pull through the remaining two loops.',
        diagramKind: 'pull-through-all',
        loopsOnHook: 2,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Yarn over and pull through the last 2 loops to finish with 1 loop',
      },
    ],
    tips: [
      'Double crochet grows twice as fast as single crochet, making it deeply rewarding for your first scarf or granny square!',
      'Keep all three loops on your hook at roughly the same height before pulling through two at a time.',
    ],
    commonMistake:
      'Forgetting whether the turning chain of 3 counts as a stitch in your pattern. Check the pattern notes—most double crochet patterns count the turning ch-3 as your first stitch.',
    greatFor:
      'Granny squares, blankets, scarves, and lightweight cardigans',
  },
  {
    id: 'tr',
    order: 6,
    name: 'Treble Crochet',
    shortName: 'Treble Crochet',
    abbreviation: 'tr',
    ukEquivalent: 'Double Treble (dtr)',
    difficulty: 'Beginner to Intermediate',
    category: 'fabric',
    turningChain: '4 ch',
    relativeHeight: 5,
    fabricFeel: 'Tall, open, airy, and lacy',
    oneLineSummary:
      'An extra-tall stitch made with two yarn overs for breezy, open fabric.',
    description:
      'Treble crochet is a taller stitch that creates an open and airy fabric. It is useful for projects where you want more height and space between stitches.',
    imageUrl: '/src/assets/images/stitch_treble_crochet_1797388387232.jpg',
    imageAlt:
      'Close-up photograph of a soft cream-oat treble crochet swatch showing tall, open, twisted vertical posts with wide spaces between stitches beside a wooden hook.',
    accentHex: '#DCD4EF',
    steps: [
      {
        title: 'Yarn over twice',
        instruction:
          'Wrap the yarn over your hook twice before inserting it.',
        diagramKind: 'yarn-over-twice',
        loopsOnHook: 1,
        yarnOverCount: 2,
        hookInserted: false,
        actionHint: 'Wrap yarn over the hook TWO times from back to front',
      },
      {
        title: 'Insert the hook',
        instruction: 'Insert the hook into the stitch.',
        diagramKind: 'insert-hook',
        loopsOnHook: 1,
        yarnOverCount: 2,
        hookInserted: true,
        actionHint: 'Hold the 2 wraps steady with one finger while inserting under the top V',
      },
      {
        title: 'Yarn over and pull up a loop',
        instruction: 'Yarn over and pull up a loop.',
        diagramKind: 'pull-up-loop',
        loopsOnHook: 4,
        yarnOverCount: 0,
        hookInserted: false,
        actionHint: 'Pull a loop back out—count 4 loops lined up on your hook',
      },
      {
        title: 'Pull through first two loops',
        instruction: 'Yarn over and pull through the first two loops.',
        diagramKind: 'pull-through-partial',
        loopsOnHook: 4,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Yarn over and pull through ONLY the first 2 loops (3 remain)',
      },
      {
        title: 'Pull through next two loops',
        instruction: 'Yarn over and pull through the next two loops.',
        diagramKind: 'pull-through-partial',
        loopsOnHook: 3,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Yarn over and pull through the next 2 loops (2 remain)',
      },
      {
        title: 'Pull through last two loops',
        instruction: 'Yarn over and pull through the last two loops.',
        diagramKind: 'pull-through-all',
        loopsOnHook: 2,
        yarnOverCount: 0,
        pullCount: 2,
        hookInserted: false,
        actionHint: 'Yarn over and pull through the final 2 loops to finish with 1 loop',
      },
    ],
    tips: [
      'Hold the two starting yarn overs steady against the hook with your index finger so they do not slip loose as you insert the hook.',
      'Treble crochet is great for mesh market bags, summer wraps, and tall flower petals.',
    ],
    commonMistake:
      'Dropping one of the initial yarn overs when pulling up a loop. Take it slow and count 4 loops on your hook before you start pulling through twos.',
    greatFor:
      'Summer shawls, market tote bags, lacy borders, and tall textured cables',
  },
];

export const ABBREVIATIONS: AbbreviationEntry[] = [
  {
    abbr: 'ch',
    fullName: 'Chain',
    category: 'Basic Stitch',
    meaning:
      'The starting loop foundation or a turning step between rows.',
  },
  {
    abbr: 'sl st',
    fullName: 'Slip Stitch',
    category: 'Basic Stitch',
    meaning:
      'Joins stitches together or moves across a row with almost no height.',
  },
  {
    abbr: 'sc',
    fullName: 'Single Crochet',
    category: 'Basic Stitch',
    meaning: 'A short, sturdy stitch that makes dense, neat fabric.',
  },
  {
    abbr: 'hdc',
    fullName: 'Half Double Crochet',
    category: 'Basic Stitch',
    meaning:
      'A medium-height stitch pulled through all 3 loops at once.',
  },
  {
    abbr: 'dc',
    fullName: 'Double Crochet',
    category: 'Basic Stitch',
    meaning:
      'A tall, flexible stitch worked in two steps of two loops.',
  },
  {
    abbr: 'tr',
    fullName: 'Treble Crochet',
    category: 'Basic Stitch',
    meaning:
      'An extra-tall, airy stitch starting with two yarn overs.',
  },
  {
    abbr: 'st',
    fullName: 'Stitch',
    category: 'Pattern Term',
    meaning:
      'Refers to a single stitch in the current or previous row.',
  },
  {
    abbr: 'sts',
    fullName: 'Stitches',
    category: 'Pattern Term',
    meaning:
      'Plural of stitch, often shown at the end of a row for your stitch count.',
  },
  {
    abbr: 'sp',
    fullName: 'Space',
    category: 'Pattern Term',
    meaning:
      'An open gap between stitches (like a ch-1 space) where you place your hook.',
  },
  {
    abbr: 'sk',
    fullName: 'Skip',
    category: 'Action',
    meaning: 'Pass over the next stitch without working into it.',
  },
  {
    abbr: 'rep',
    fullName: 'Repeat',
    category: 'Action',
    meaning:
      'Do the same sequence of stitches again as shown in parentheses or asterisks.',
  },
  {
    abbr: 'rnd',
    fullName: 'Round',
    category: 'Pattern Term',
    meaning:
      'One full circle of stitches when crocheting in the round (like coasters or hats).',
  },
  {
    abbr: 'row',
    fullName: 'Row',
    category: 'Pattern Term',
    meaning: 'One straight line of stitches worked back and forth.',
  },
  {
    abbr: 'yo',
    fullName: 'Yarn Over',
    category: 'Action',
    meaning:
      'Wrap your working yarn from back to front over your crochet hook.',
  },
];

export const US_UK_TERMS = [
  { us: 'Chain (ch)', uk: 'Chain (ch)' },
  { us: 'Slip Stitch (sl st)', uk: 'Slip Stitch (sl st)' },
  { us: 'Single Crochet (sc)', uk: 'Double Crochet (dc)' },
  { us: 'Half Double Crochet (hdc)', uk: 'Half Treble Crochet (htr)' },
  { us: 'Double Crochet (dc)', uk: 'Treble Crochet (tr)' },
  { us: 'Treble Crochet (tr)', uk: 'Double Treble Crochet (dtr)' },
];
