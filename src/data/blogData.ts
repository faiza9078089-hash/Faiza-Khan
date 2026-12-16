export type BlogSlug =
  | 'beginners-guide-to-crochet'
  | 'understanding-crochet-stitches'
  | 'common-crochet-mistakes';

export type BlogVisualKey =
  | 'hook-and-grip'
  | 'yarn-weights'
  | 'stitch-anatomy'
  | 'six-stitch-heights'
  | 'edge-counting'
  | 'loop-placement';

export interface MistakeGuideBlock {
  number: number;
  title: string;
  whatItIs: string;
  whyItHappens: string;
  effectOnProject: string;
  solutionSteps: string[];
  preventionTip: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { label?: string; text: string }[];
  numberedSteps?: string[];
  closingNote?: string;
  callout?: { title: string; text: string };
  visual?: {
    key: BlogVisualKey;
    caption: string;
  };
  mistakeBlocks?: MistakeGuideBlock[];
}

export interface ArticleSeoKeywords {
  mainKeywords: string[];
  additionalKeyword: string;
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleFaqSection {
  id: string;
  heading: string;
  intro: string;
  items: ArticleFaqItem[];
}

export interface BlogArticle {
  slug: BlogSlug;
  url: `/blog/${BlogSlug}`;
  title: string;
  category: string;
  readingTime: string;
  metaDescription: string;
  seoKeywords: ArticleSeoKeywords;
  shortDescription: string;
  intro: string;
  coverImage: string;
  coverAlt: string;
  sections: ArticleSection[];
  faqSection: ArticleFaqSection;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'beginners-guide-to-crochet',
    url: '/blog/beginners-guide-to-crochet',
    title: "The Ultimate Beginner's Guide to Crochet",
    category: 'Getting Started',
    readingTime: '9 min read',
    metaDescription:
      "A complete beginner's guide to crochet covering tools, yarn weights, hook grips, slip knots, chains, basic stitches, and practice tips.",
    seoKeywords: {
      mainKeywords: ['crochet for beginners', 'how to crochet'],
      additionalKeyword: 'learn to crochet',
    },
    shortDescription:
      'Everything you need to go from zero experience to holding a hook, choosing your first yarn, and making your very first stitches.',
    intro:
      'Have you ever admired a cozy handmade blanket, a cute crocheted tote bag, or a tiny plush toy and wondered how anyone turns a single strand of yarn into something so sturdy and detailed? You are in the right place. This complete beginner guide walks you through everything gently, assuming zero prior experience.',
    coverImage: '/src/assets/images/blog_beginners_guide_1797393453520.jpg',
    coverAlt:
      'Overhead photograph of a beginner crochet starter kit with dusty pink and sage green cotton yarn balls, a wooden crochet hook, stitch markers, scissors, and a yarn needle on cream linen.',
    sections: [
      {
        id: 'intro-to-crochet',
        heading: '1. Introduction to Crochet',
        paragraphs: [
          'Crochet is one of the most welcoming, portable, and calming creative hobbies you can learn. Unlike crafts that require bulky machinery, complicated setup, or a dedicated studio, crochet needs almost nothing to begin: just a single ball of yarn and one hook small enough to tuck into a pencil pouch.',
          'What makes crochet especially rewarding for younger and first-time makers is how quickly you see progress. Within a single afternoon of calm practice, you can create a textured square coaster, a colorful scrunchie, or the beginnings of a cozy scarf. Every expert crocheter you admire online started with the exact same wobbly first loop.',
        ],
      },
      {
        id: 'what-crochet-is',
        heading: '2. What Crochet Actually Is',
        paragraphs: [
          'The word "crochet" comes from the French word for "small hook." At its simplest, crochet is the craft of pulling loops of yarn through other loops using a hooked tool to create interconnected fabric.',
          'Each time you pull a strand of yarn through a loop on your hook, you form a tiny, interlocking stitch that stays secure on its own. By working those stitches side by side in flat rows—or spiraling outward in circles called rounds—you can build anything from soft blankets and cardigans to structured market bags and cute stuffed plushies.',
        ],
      },
      {
        id: 'crochet-vs-knitting',
        heading: '3. How Crochet Differs from Knitting',
        paragraphs: [
          'People often group crochet and knitting together because both crafts turn yarn into handmade fabric, yet they look and feel quite different while you are making them.',
        ],
        bullets: [
          {
            label: 'One hook vs. two needles',
            text: 'Knitting uses two pointed needles that hold dozens of open, active loops at the same time. Crochet uses a single hook and usually keeps just one active loop resting on the hook when a stitch is finished.',
          },
          {
            label: 'Mistakes are much easier to fix',
            text: 'Because crochet only holds one live loop at a time, your project will not unravel in a vertical ladder if your hook slips out. If you spot an error, you simply pull the yarn back gently to that spot and slip your hook back into the single open loop.',
          },
          {
            label: 'Fabric texture and drape',
            text: 'Knitting naturally produces thinner, stretchy fabric ideal for fitted sweaters and socks. Crochet creates slightly thicker, sculpted stitches with wonderful structure—making it brilliant for blankets, granny squares, bags, coasters, and toys.',
          },
        ],
      },
      {
        id: 'essential-tools',
        heading: '4. Essential Crochet Tools',
        paragraphs: [
          'You do not need an overflowing craft drawer to start crocheting. Five inexpensive basics are all you need for your first several projects:',
        ],
        bullets: [
          {
            label: 'One medium crochet hook',
            text: 'A 5.0 mm (US H-8) or 5.5 mm (US I-9) aluminum or smooth wooden hook gives you great control without feeling too tiny.',
          },
          {
            label: 'One ball of smooth, light-colored yarn',
            text: 'Pick a light pastel shade such as sage green, dusty pink, soft lavender, or cream. Light colors let you see every individual loop clearly while you learn.',
          },
          {
            label: 'Small craft scissors',
            text: 'For trimming your working yarn cleanly when you finish a piece or switch colors.',
          },
          {
            label: 'A blunt yarn needle (tapestry needle)',
            text: 'This wide-eyed, rounded-tip needle helps you weave loose yarn tails neatly into the back of your stitches so nothing pokes out or comes undone.',
          },
          {
            label: 'Locking stitch markers',
            text: 'These tiny safety-pin-shaped plastic clips hook into the first and last stitch of a row so you never lose your edges.',
          },
        ],
      },
      {
        id: 'understanding-yarn',
        heading: '5. Understanding Different Types of Yarn',
        paragraphs: [
          'Walking down a yarn aisle for the first time can feel dazzling, because yarn comes in dozens of fibers and textures. When you are a beginner, clarity and smoothness matter most.',
          'Smooth 100% cotton yarn (or cotton-blend yarn) holds its twist tightly without shedding fuzz, which makes every single V-shaped loop stand out crisply. It is fantastic for coasters, dishcloths, and summer bags. Worsted-weight acrylic yarn is soft, affordable, slightly stretchy, and gentle on fingers—ideal for scarves, beanies, and beginner swatches.',
          'Hold off on fluffy eyelash yarn, dark black yarn, or super-slippery chenille yarn for now. Those make it hard to spot where to insert your hook. Once your hands recognize stitches automatically, you will enjoy experimenting with any texture you like.',
        ],
      },
      {
        id: 'choosing-hook',
        heading: '6. How to Choose the Correct Crochet Hook',
        paragraphs: [
          'Every yarn ball wears a paper band called a yarn label. Look on the back of that label for a tiny illustration of a crochet hook next to a millimeter measurement (such as 5.0 mm) and a US letter (such as H-8). That number tells you the ideal hook size for that specific yarn.',
          'Hooks are usually crafted from smooth aluminum, warm bamboo/wood, or ergonomic soft-grip handles. Aluminum hooks let yarn glide effortlessly, while bamboo or beechwood hooks provide subtle natural friction that stops slippery cotton from sliding off accidentally. Start with one comfortable 5.0 mm hook and build from there.',
        ],
        visual: {
          key: 'hook-and-grip',
          caption:
            'Parts of a crochet hook and the two classic ways beginners hold it comfortably.',
        },
      },
      {
        id: 'yarn-weight',
        heading: '7. Understanding Yarn Weight',
        paragraphs: [
          'In crochet, the phrase "yarn weight" describes how thick or thin the strand of yarn is—not how heavy the skein weighs. Craft yarn labels use a standard numbering system from 0 (ultra-fine lace thread) up to 7 (thick jumbo blanket yarn).',
          'For your very first stitches, look for the number 4 inside a little yarn-skein icon, often labeled Medium, Worsted, or Aran weight. Medium #4 yarn is thick enough to see easily, light enough for relaxed hands, and matches a 5.0 mm hook wonderfully.',
        ],
        visual: {
          key: 'yarn-weights',
          caption:
            'Comparing common yarn thicknesses: Category 4 (Medium / Worsted) offers the easiest balance for beginners.',
        },
      },
      {
        id: 'holding-hook-and-yarn',
        heading: '8. How to Hold a Crochet Hook and Yarn',
        paragraphs: [
          'There is no single mandatory way to hold your hook or yarn. Whatever feels natural without squeezing or cramping your fingers is the right grip for you. Most crocheters choose one of two relaxed hook grips:',
        ],
        bullets: [
          {
            label: 'The Pencil Grip',
            text: 'Hold your hook in your dominant hand just like a pen or pencil, resting your thumb lightly on the flat indentation near the center of the shaft.',
          },
          {
            label: 'The Knife Grip',
            text: 'Hold your hook overhand from above, like holding a butter knife. Your thumb rests along the side flat spot while your fingers curl comfortably underneath.',
          },
        ],
        closingNote:
          'With your other hand (your yarn hand), drape the working yarn gently over your index finger so you can guide it toward the hook, and use your thumb and middle finger to pinch the crochet fabric right below the stitch you are working into. Pinching close to the hook gives you steady control.',
      },
      {
        id: 'slip-knot',
        heading: '9. Learning the Slip Knot',
        paragraphs: [
          'Nearly every crochet project starts by placing a tiny adjustable loop called a slip knot onto your hook. Think of it as your anchor.',
        ],
        numberedSteps: [
          'Pull out about 6 inches (15 cm) of yarn from your ball and drape it into a simple circular loop, letting the working strand connected to the ball cross behind the loop.',
          'Reach your hook—or your fingers—through the center of the loop and grab the working yarn strand sitting behind it.',
          'Pull that strand forward gently through the loop while holding onto the short yarn tail.',
          'Slide the loop onto your crochet hook and pull the working yarn gently until the loop hugs the shaft snugly—not so tight that it cannot slide smoothly back and forth.',
        ],
      },
      {
        id: 'first-chain',
        heading: '10. Making Your First Chain (ch)',
        paragraphs: [
          'Once your slip knot sits comfortably on the hook, you are ready to make a foundation chain—a flexible braid of connected loops that acts as the starting base for rows of stitches.',
        ],
        numberedSteps: [
          'Hold the knot gently right below the hook between your thumb and middle finger.',
          'Wrap the working yarn from back to front over your crochet hook (this motion is called a yarn over).',
          'Turn the hook tip slightly downward so it catches the wrapped yarn, and pull it smoothly back through the loop already on your hook.',
          'You just made your first chain stitch! Repeat steps 2 and 3 ten or fifteen times until you have a neat braid of V-shaped loops.',
        ],
        callout: {
          title: 'Quick Beginner Tip',
          text: 'Keep your chains relaxed and roomy. Beginners often pull chains super tight, which makes inserting the hook into them on Row 1 frustrating. Let each loop slide smoothly along the thickest part of the hook shaft.',
        },
      },
      {
        id: 'basic-stitches',
        heading: '11. Introduction to Basic Crochet Stitches',
        paragraphs: [
          'Once you feel comfortable making a chain, just five core stitches unlock almost every beginner pattern in the world (using US crochet terminology):',
        ],
        bullets: [
          {
            label: 'Slip Stitch (sl st)',
            text: 'The flattest stitch, used mostly to join circles closed or move neatly across a row without adding height.',
          },
          {
            label: 'Single Crochet (sc)',
            text: 'Short, sturdy, and compact. Creates dense, neat fabric perfect for coasters, dishcloths, and plushies.',
          },
          {
            label: 'Half Double Crochet (hdc)',
            text: 'Medium-height and wonderfully soft, landing neatly between single and double crochet.',
          },
          {
            label: 'Double Crochet (dc)',
            text: 'A classic taller stitch that grows projects twice as fast and gives blankets and scarves lovely drape.',
          },
          {
            label: 'Treble Crochet (tr)',
            text: 'An extra-tall, breezy stitch that creates lacy, open fabric for shawls and market totes.',
          },
        ],
      },
      {
        id: 'abbreviations',
        heading: '12. Understanding Crochet Abbreviations',
        paragraphs: [
          'When you look at a real crochet pattern, it can feel like reading a secret code: "ch 12, sc in 2nd ch from hook and across (11 sts)." Pattern writers shorten words so instructions stay clean and easy to scan while your hands are busy holding yarn.',
          'Once you learn just a handful of common abbreviations—ch (chain), sc (single crochet), hdc (half double crochet), dc (double crochet), tr (treble crochet), sl st (slip stitch), yo (yarn over), and st (stitch)—patterns suddenly read like clear, friendly recipes. You can always keep our Loop & Learn Cheat Sheet open beside you as you go.',
        ],
      },
      {
        id: 'practise-tips',
        heading: '13. Tips for Practising as a Beginner',
        paragraphs: [
          'Give yourself permission to make messy practice squares before starting a big blanket or sweater! Making a tiny 15-stitch by 10-row practice swatch teaches your hands muscle memory without any pressure.',
        ],
        bullets: [
          {
            text: 'Practise for 10 to 15 minutes at a time so your hands stay relaxed and never feel sore.',
          },
          {
            text: 'Use stitch markers on the first and last stitch of every row while you are learning to keep edges straight.',
          },
          {
            text: 'Always check whether a pattern uses US terminology or UK terminology before you start.',
          },
          {
            text: 'Never feel discouraged about "frogging" (unraveling a row when you want to retry)—even seasoned crocheters frog rows all the time!',
          },
        ],
      },
      {
        id: 'common-questions',
        heading: '14. Common Beginner Questions',
        paragraphs: [
          'Almost every new crocheter wonders the exact same things during their first week. Here are quick, honest answers:',
        ],
        bullets: [
          {
            label: 'Does the loop on my hook count as a stitch?',
            text: 'No! Never count the active loop sitting on your hook when counting chains or finished stitches.',
          },
          {
            label: 'Why does my practice square keep getting narrower?',
            text: 'You are likely skipping the very last stitch at the end of a row because it tucks slightly downward. Putting a stitch marker in your first stitch every time solves this immediately.',
          },
          {
            label: 'What should my very first real project be?',
            text: 'A square cotton coaster, a simple mug rug, or a chunky scarf in single or half double crochet lets you practise straight rows and finish something useful right away.',
          },
        ],
      },
      {
        id: 'conclusion',
        heading: '15. Ready to Make Your First Loop?',
        paragraphs: [
          'Every beautiful handmade piece—from a simple bookmark to an heirloom blanket—was built one stitch at a time by someone who once sat down with a hook for the very first time and wondered how to make a slip knot.',
          'Take a deep breath, keep your shoulders dropped, and enjoy the rhythm of the yarn moving through your fingers. Whenever you are ready, visit our Stitch Guide to walk through each basic stitch step by step. You have got this!',
        ],
      },
    ],
    faqSection: {
      id: 'faq',
      heading: 'Frequently Asked Questions: Learning How to Crochet',
      intro:
        'Quick, direct answers to the questions new crocheters ask most before picking up their first hook.',
      items: [
        {
          question: 'What is the easiest yarn and hook size for crochet beginners?',
          answer:
            'A smooth, light-colored Category 4 (Medium / Worsted weight) cotton or acrylic yarn paired with a 5.0 mm (US H-8) hook is the easiest combination for beginners. Light colors let you see every V-shaped loop clearly while smooth yarn glides without splitting.',
        },
        {
          question: 'Is crochet easier to learn than knitting?',
          answer:
            'Many beginners find crochet slightly easier at the start because you only work with one hook and one active loop at a time. If you make a mistake, it is simple to pull back a few stitches without losing an entire row of live loops.',
        },
        {
          question: 'Which crochet stitch should a complete beginner learn first?',
          answer:
            'Start by learning how to tie a slip knot and make a Chain Stitch (ch). Once you can keep your chain loops even, move directly to Single Crochet (sc), then Half Double Crochet (hdc), and Double Crochet (dc).',
        },
        {
          question: 'How long does it take to learn the basics of crochet?',
          answer:
            'Most beginners can learn to hold a hook, make a starting chain, and practice single crochet rows within 30 to 60 minutes. Practicing 15 minutes a day for one week is usually enough to finish your first simple square coaster or scarf.',
        },
      ],
    },
  },
  {
    slug: 'understanding-crochet-stitches',
    url: '/blog/understanding-crochet-stitches',
    title: 'Understanding Crochet Stitches and How They Work',
    category: 'Stitch Mechanics',
    readingTime: '10 min read',
    metaDescription:
      'Understand basic crochet stitches, stitch anatomy, loop height, tension, and crochet abbreviations to read patterns with confidence.',
    seoKeywords: {
      mainKeywords: ['basic crochet stitches', 'crochet stitches'],
      additionalKeyword: 'crochet abbreviations',
    },
    shortDescription:
      'Discover how crochet stitches are built, what the top V-loops mean, how stitch height transforms fabric, and how to read patterns confidently.',
    intro:
      'Once you learn how to make a chain and a basic single crochet, a wonderful lightbulb moment happens when you realize that almost every stitch in crochet follows the exact same family pattern. Understanding how stitches are structured makes learning new techniques—and reading patterns—dramatically easier.',
    coverImage: '/src/assets/images/blog_stitch_anatomy_1797393452703.jpg',
    coverAlt:
      'Editorial photograph of four cotton crochet swatches arranged side by side from short dense sage green stitches to tall open cream stitches next to a wooden hook.',
    sections: [
      {
        id: 'intro-stitches',
        heading: '1. Introduction to Crochet Stitches',
        paragraphs: [
          'To a brand-new beginner, crochet fabric can look like a mysterious maze of knots and yarn twists. You might memorize the steps for single crochet or double crochet without really seeing what your hook is doing underneath the surface.',
          'Once you learn to see the simple anatomy of a stitch—where it starts, where the top loops sit, and how height is created—everything clicks into place. Instead of blindly poking your hook into spaces, you will know with certainty where every stitch belongs.',
        ],
      },
      {
        id: 'what-a-stitch-is',
        heading: '2. What a Crochet Stitch Actually Is',
        paragraphs: [
          'Every crochet stitch is simply a miniature pillar of yarn anchored into the row below and capped with a neat horizontal braid on top. That pillar might be flat (like a slip stitch), short and stout (like a single crochet), or tall and airy (like a treble crochet).',
          'Regardless of height, every standard stitch accomplishes the same job: it connects to a stitch below, builds vertical height, and leaves a fresh top loop ready for the next row to anchor into.',
        ],
      },
      {
        id: 'stitch-anatomy',
        heading: '3. Understanding Stitch Anatomy',
        paragraphs: [
          'Look closely at the top edge of any row of crochet stitches and you will notice a neat line of little "V" shapes running side by side, looking almost like tiny braids.',
        ],
        bullets: [
          {
            label: 'Front Loop (FLO)',
            text: 'The side of the top "V" closest to your body while you hold your work.',
          },
          {
            label: 'Back Loop (BLO)',
            text: 'The side of the top "V" farthest away from your body.',
          },
          {
            label: 'The Stitch Post',
            text: 'The vertical body of the stitch sitting directly underneath that top "V". Taller stitches like double and treble crochet have very clear, countable posts.',
          },
          {
            label: 'The Turning Chain',
            text: 'A small ladder of chain stitches made at the start of a new row to lift your hook up to the height of the stitches you are about to make.',
          },
        ],
        visual: {
          key: 'stitch-anatomy',
          caption:
            'Every crochet stitch has a vertical post topped by a two-strand "V" (front loop and back loop) where your next row inserts.',
        },
      },
      {
        id: 'how-loops-work',
        heading: '4. What Loops Are and How They Work',
        paragraphs: [
          'When you watch a crochet tutorial, you hear two phrases constantly: "yarn over" and "pull through." Those loops on your hook act like temporary building blocks.',
          'Each extra yarn over you wrap before inserting your hook adds another layer of height inside your finished stitch. Pulling through loops two at a time stacks those wraps neatly into a taller vertical column. Pulling through all loops at once compresses the stitch shorter and denser.',
        ],
      },
      {
        id: 'foundation-chain',
        heading: '5. Understanding the Foundation Chain',
        paragraphs: [
          'Your starting chain is the base edge of your project. Look closely at a chain lying flat: the front faces you with neat "V" shapes, while the back has little horizontal bumps down the spine.',
          'When working Row 1 into your foundation chain, most beginners slide the hook under the top leg of each V-shape (or into the back bump for an extra tidy edge). Always skip the chain closest to your hook—called the "second chain from hook" for single crochet—because you need a tiny bit of turning height before starting Stitch 1.',
        ],
      },
      {
        id: 'how-stitches-build',
        heading: '6. How Stitches Build on Top of One Another',
        paragraphs: [
          'As you finish Row 1 and flip your work over like turning the page of a book, those top V-braids from Row 1 now become the foundation for Row 2. Unless a pattern tells you otherwise, you slide your hook right underneath BOTH strands of the top "V" (both front and back loops together).',
          'Because Row 2 sits squarely on top of Row 1, your stitch count stays identical from row to row—15 stitches on Row 1 support 15 stitches on Row 2, creating crisp, straight rectangle sides.',
        ],
      },
      {
        id: 'comparing-six-stitches',
        heading: '7. Comparing the Six Essential Stitches',
        paragraphs: [
          'Think of the six fundamental stitches (in US terminology) as a staircase rising step by step from flat to extra tall:',
        ],
        bullets: [
          {
            label: 'Chain (ch)',
            text: 'Zero vertical height; creates a flexible horizontal cord of loops used to start rows and turn corners.',
          },
          {
            label: 'Slip Stitch (sl st)',
            text: 'Almost zero height; pulls straight through both the stitch and your hook loop in one motion to join or edge neatly.',
          },
          {
            label: 'Single Crochet (sc)',
            text: '1 unit tall. No initial yarn over; you pull up a loop (2 on hook) and pull through both. Builds firm, dense fabric.',
          },
          {
            label: 'Half Double Crochet (hdc)',
            text: 'About 1.5 units tall. Starts with 1 yarn over, pulls up a loop (3 on hook), and pulls through all 3 loops at once.',
          },
          {
            label: 'Double Crochet (dc)',
            text: '2 units tall. Starts with 1 yarn over, pulls up a loop (3 on hook), then closes 2 loops at a time in two steps.',
          },
          {
            label: 'Treble Crochet (tr)',
            text: '3 units tall. Starts with 2 yarn overs, pulls up a loop (4 on hook), and closes 2 loops at a time across three steps.',
          },
        ],
        visual: {
          key: 'six-stitch-heights',
          caption:
            'Side-by-side stitch height comparison from Chain (ch) and Slip Stitch (sl st) up to Treble Crochet (tr), with turning chain counts.',
        },
      },
      {
        id: 'stitch-height-and-fabric',
        heading: '8. How Stitch Height Affects Crochet Fabric',
        paragraphs: [
          'Choosing a stitch changes far more than just how fast your project grows—it transforms how the finished fabric bends, feels, and behaves.',
          'Short stitches like single crochet pack yarn tightly together, creating sturdy, wind-blocking fabric with tiny pinholes. That makes sc wonderful for bags, baskets, pot holders, and stuffed animals where stuffing must not peek through. Taller stitches like double and treble crochet leave gentle space between vertical posts, creating light, drapey, breathable fabric ideal for scarves, shawls, and cozy throw blankets.',
        ],
      },
      {
        id: 'stitch-tension',
        heading: '9. Understanding Stitch Tension (Gauge)',
        paragraphs: [
          'Tension simply means how tightly or loosely you hold your yarn while forming each stitch. Two people using the exact same yarn and 5.0 mm hook can make noticeably different swatches if one crochets tightly and the other crochets loosely.',
          'Tight tension creates stiff, smaller fabric that can hurt your wrists over time. Loose tension creates floppy, oversized loops. Aim for "Goldilocks tension"—relaxed enough that your hook glides effortlessly through every V-loop without tugging, yet snug enough that stitches look tidy and even.',
        ],
      },
      {
        id: 'recognizing-stitches',
        heading: '10. How to Recognize Stitches Visually',
        paragraphs: [
          'With a tiny bit of practice, you can look at any crocheted item and spot which stitch was used just by reading its rows:',
        ],
        bullets: [
          {
            label: 'Single crochet',
            text: 'Looks like rows of tight, boxy little X or V knots with almost zero open gaps between them.',
          },
          {
            label: 'Half double crochet',
            text: 'Shows slightly taller slanted stitches with a subtle, continuous horizontal bar (the third loop) running cleanly between rows.',
          },
          {
            label: 'Double crochet',
            text: 'Displays clear vertical columns (posts) stacked neatly row on row with tiny breathable windows between each post.',
          },
          {
            label: 'Treble crochet',
            text: 'Reveals noticeably tall, twisted vertical posts with airy open spaces wide enough to see light through.',
          },
        ],
      },
      {
        id: 'understanding-patterns',
        heading: '11. Understanding Written Crochet Patterns',
        paragraphs: [
          'A crochet pattern is simply a step-by-step recipe written row by row or round by round. At the top, patterns always list your yarn weight, recommended hook size, US or UK terminology, and any special stitches.',
          'Take it one line at a time. For example: "Row 2: Ch 1, turn. Sc in each st across (12 sts)." Reading that sentence smoothly means: chain 1 for turning height, flip your work over, place 1 single crochet into each of the 12 stitches from Row 1, and double-check that you have 12 stitches at the end.',
        ],
      },
      {
        id: 'abbreviations-in-patterns',
        heading: '12. How Abbreviations Work Together in Patterns',
        paragraphs: [
          'Patterns often combine stitch abbreviations with punctuation like asterisks (*) or parentheses () to save space when actions repeat. For example, "*sc in next st, ch 1, sk next st; rep from * across" simply tells you to repeat the mini pattern inside the asterisks—single crochet, chain 1, skip 1 stitch—all the way to the end of the row.',
          'If a phrase ever feels confusing, rewrite that single line in full plain English on a sticky note before starting the row. Within a few projects, your eyes will translate abbreviations automatically.',
        ],
      },
      {
        id: 'why-counting-matters',
        heading: '13. Why Stitch Counting Matters',
        paragraphs: [
          'Notice how almost every row in a pattern ends with a number in parentheses, like "(20 sts)"? That number is your built-in safety net. Counting your stitches at the end of every single row while you are learning catches accidental skipped stitches or extra stitches immediately—when fixing them takes ten seconds instead of ten rows later.',
          'Remember: count the top V-shapes along the edge, and never count the active loop sitting on your crochet hook.',
        ],
      },
      {
        id: 'consistency-tips',
        heading: '14. Tips for Improving Stitch Consistency',
        paragraphs: [
          'If your early swatches look slightly bumpy or wavy, do not worry—consistent stitches come from comfortable muscle memory rather than perfectionism.',
        ],
        bullets: [
          {
            text: 'Always push each new loop back onto the smooth cylindrical shaft of your hook (not the narrow neck near the tip) so every stitch is sized accurately by the hook.',
          },
          {
            text: 'Pull your yarn steadily from a loose pile beside you instead of tugging directly against a heavy, rolling yarn ball.',
          },
          {
            text: 'Make small 10-stitch swatches switching between sc, hdc, and dc to train your eyes to spot the differences immediately.',
          },
        ],
      },
      {
        id: 'conclusion-stitches',
        heading: '15. Putting Stitch Knowledge Into Practice',
        paragraphs: [
          'Understanding what happens inside a stitch turns crochet from guesswork into pure creative freedom. Now when you look at a pattern, you know how loops build height, why turning chains exist, and how each of the six basic stitches shapes your fabric.',
          'Keep your stitch markers handy, celebrate every even row, and enjoy exploring our interactive Stitch Guide whenever you want a visual refresher!',
        ],
      },
    ],
    faqSection: {
      id: 'faq',
      heading: 'Questions and Answers About Crochet Stitches',
      intro:
        'Clear answers about stitch anatomy, turning chains, stitch height, and US vs. UK crochet terms.',
      items: [
        {
          question: 'What is the difference between US and UK crochet stitch names?',
          answer:
            'US and UK crochet patterns use the exact same stitch names for different stitch heights. A US Single Crochet (sc) is called a Double Crochet (dc) in UK terms, and a US Double Crochet (dc) is called a UK Treble Crochet (tr). Always check which terminology a pattern uses before beginning.',
        },
        {
          question: 'Where do I insert my hook for a standard crochet stitch?',
          answer:
            'Unless a pattern asks for Front Loop Only (FLO) or Back Loop Only (BLO), always insert your hook underneath both strands of the top "V" of the stitch from the previous row.',
        },
        {
          question: 'Why do patterns tell me to chain 1, 2, or 3 at the start of a row?',
          answer:
            'Those extra chains are called a turning chain. They raise your hook up to the height of the stitch you are about to crochet so your row edges stay flat instead of pulling tightly downward.',
        },
        {
          question: 'Which basic stitch grows a crochet project the fastest?',
          answer:
            'Among the six foundational stitches, Double Crochet (dc) and Treble Crochet (tr) build height the fastest because each stitch is two to three times taller than a Single Crochet (sc), creating lighter and more flexible fabric.',
        },
      ],
    },
  },
  {
    slug: 'common-crochet-mistakes',
    url: '/blog/common-crochet-mistakes',
    title: '10 Common Crochet Mistakes Beginners Make (And How to Fix Them)',
    category: 'Troubleshooting',
    readingTime: '11 min read',
    metaDescription:
      'Fix 10 common crochet mistakes beginners make—from tight yarn and uneven edges to skipped stitches—with simple step-by-step solutions.',
    seoKeywords: {
      mainKeywords: ['common crochet mistakes', 'crochet mistakes'],
      additionalKeyword: 'how to fix crochet mistakes',
    },
    shortDescription:
      'Struggling with curling swatches, shrinking rows, or tight loops? Here are the 10 most common beginner hiccups and exactly how to fix every one.',
    intro:
      'Every single crocheter—even people who design gorgeous sweaters today—started out with trapezoid-shaped dishcloths, rock-hard foundation chains, and mysterious extra stitches appearing out of nowhere. Mistakes in crochet are not failures; they are literally how your hands learn tension and stitch anatomy. Let us walk through the ten most common beginner hiccups and how to solve them with ease.',
    coverImage: '/src/assets/images/blog_common_mistakes_1797393454540.jpg',
    coverAlt:
      'Overhead photograph of a sage green crochet swatch with pastel locking stitch markers clipped on the edge stitches and a wooden hook beside curly unraveled yarn.',
    sections: [
      {
        id: 'mistakes-list',
        heading: 'Ten Common Beginner Mistakes & Practical Fixes',
        paragraphs: [
          'Scan the list below whenever something looks a little wonky in your project—you will probably spot your exact situation right away along with an easy fix.',
        ],
        visual: {
          key: 'edge-counting',
          caption:
            'How skipping the last stitch shrinks your work into a triangle, adding into the turning chain flares it out, and stitch markers keep edges crisp and straight.',
        },
        mistakeBlocks: [
          {
            number: 1,
            title: 'Holding the Yarn Too Tightly',
            whatItIs:
              'Pulling the working yarn so taut while forming loops that your stitches shrink tight against the hook throat.',
            whyItHappens:
              'When concentrating hard on learning a new motion, beginners naturally tense their fingers and pull tight to feel "in control" of the hook.',
            effectOnProject:
              'Your fabric feels stiff like cardboard, your foundation chain curls tightly, and forcing the hook into the next row feels like a battle—often tiring out your hands.',
            solutionSteps: [
              'Pause, drop your shoulders, and shake out your fingers for five seconds.',
              'Whenever you pull up a loop, intentionally slide it slightly up onto the thick, smooth middle shaft of your hook so the hook itself sizes the loop—not your grip.',
              'If your foundation chain is still tight, make your starting chain using a hook that is 0.5 mm or 1.0 mm larger, then switch back to your regular hook for Row 1.',
            ],
            preventionTip:
              'Keep a small pile of loose yarn pulled out from the ball next to your lap so you are never fighting resistance from the skein.',
          },
          {
            number: 2,
            title: 'Holding the Yarn Too Loosely',
            whatItIs:
              'Letting the working yarn droop completely slack without guiding tension over your yarn hand, creating giant floppy loops.',
            whyItHappens:
              'Trying to avoid tight stitches—or letting go of the working yarn after every single movement—leaves loops inconsistent in size.',
            effectOnProject:
              'Your finished swatch looks lacy even in single crochet, loops vary wildly in height, and stitches lean unevenly.',
            solutionSteps: [
              'Drape the working yarn smoothly over the index finger of your non-dominant hand and lightly tuck the tail under your ring or pinky finger.',
              'Pinch the fabric right beneath your active stitch with your thumb and middle finger for steady control.',
              'Practise pulling up each loop to the exact same comfortable height before completing the stitch.',
            ],
            preventionTip:
              'Practise a quick 10-stitch swatch focusing solely on smooth, even rhythm rather than speed.',
          },
          {
            number: 3,
            title: 'Accidentally Adding Extra Stitches',
            whatItIs:
              'Working an extra stitch into the turning chain or placing two stitches into the same edge stitch without realizing it.',
            whyItHappens:
              'At the start or end of a row, the little turning chain loop looks very tempting—so beginners often crochet into both the last real stitch AND the turning chain.',
            effectOnProject:
              'Your rectangle gradually widens outward like a fan or flared skirt, with wavy ruffles along the outer edges.',
            solutionSteps: [
              'Stop at the end of your current row and count every top "V" from edge to edge.',
              'Gently pull back (frog) rows until you reach the last row that still had the exact intended stitch count.',
              'Remember: when working single crochet or half double crochet, the ch-1 or ch-2 turning chain usually does NOT count as a stitch—do not work into it at the end of the next row.',
            ],
            preventionTip:
              'Clip a stitch marker into the very first real stitch you make on every row so you know where to stop on your return trip.',
          },
          {
            number: 4,
            title: 'Accidentally Skipping Stitches',
            whatItIs:
              'Missing the very first stitch right at the base of your turning chain or missing the final tucked-in stitch at the end of a row.',
            whyItHappens:
              'The final stitch of a row tilts slightly downward along the corner edge, hiding its top "V" unless you turn the corner slightly toward your eyes.',
            effectOnProject:
              'Each row loses one stitch, causing your straight scarf or coaster to narrow gradually into a triangle or trapezoid.',
            solutionSteps: [
              'Count your stitches right now to see how many are missing.',
              'Unravel back to the last row with the correct count.',
              'Before turning to start a new row, look right at the corner stitch you just finished—make sure it receives a stitch when you come back across.',
            ],
            preventionTip:
              'Use two stitch markers: one clipped into the first stitch of the row, and one clipped into the last stitch before you turn!',
          },
          {
            number: 5,
            title: 'Losing Track of Stitch Counts',
            whatItIs:
              'Working several rows in a row without checking how many stitches are on each row.',
            whyItHappens:
              'Once you hit a comfortable rhythm, it is easy to relax into a podcast or music and keep going without counting.',
            effectOnProject:
              'Small accidental increases or decreases stack up silently, leading to bumpy edges or pieces that do not line up when sewn together.',
            solutionSteps: [
              'Pause at the end of the row you are working on and count the top V-braids from right to left (never counting the loop on your hook).',
              'If your project is wide (like a blanket with 100+ stitches), place a stitch marker every 20 stitches so you only ever count small groups of 20.',
            ],
            preventionTip:
              'Make counting the final "V" row check a peaceful 5-second habit before making your turning chain.',
          },
          {
            number: 6,
            title: 'Using the Wrong Crochet Hook Size',
            whatItIs:
              'Grabbing whatever hook happens to be nearby—too tiny or way too oversized—regardless of your yarn thickness.',
            whyItHappens:
              'Beginners often start with a random borrowed hook without checking the yarn label’s suggested millimeter size.',
            effectOnProject:
              'A hook that is too small splits the yarn strands and creates rigid fabric; a hook that is too large produces loose, gappy fabric that loses its shape.',
            solutionSteps: [
              'Check the paper band around your yarn ball for the suggested crochet hook size (for example, 5.0 mm for medium worsted yarn).',
              'If you threw away the label, hold the yarn strand gently inside the hook throat—the yarn should fill the curved notch comfortably without bulging out or swimming loosely.',
            ],
            preventionTip:
              'Keep your yarn wrappers tucked inside a small notebook or snap a quick photo on your phone before starting a ball.',
          },
          {
            number: 7,
            title: 'Confusing Similar-Looking Stitches',
            whatItIs:
              'Mixing up slip stitch (sl st) with single crochet (sc), or confusing half double crochet (hdc) with double crochet (dc).',
            whyItHappens:
              'Their names sound similar, and both hdc and dc start with a yarn over and put three loops on the hook.',
            effectOnProject:
              'Rows change height unpredictably, creating sudden thick ridges or tight pinches inside an otherwise smooth piece.',
            solutionSteps: [
              'Pause and remember the simple loop rule: for Slip Stitch, pull straight through everything; for Single Crochet, pull up a loop then pull through 2; for Half Double, pull through all 3 loops at once; for Double Crochet, pull through 2 twice.',
              'Check our Stitch Guide visual step arrows whenever a stitch feels unfamiliar.',
            ],
            preventionTip:
              'Say the steps quietly in your head for the first few stitches of a row ("yarn over, pull up, pull through all three") until your hands lock in the motion.',
          },
          {
            number: 8,
            title: 'Crocheting Into the Wrong Loops',
            whatItIs:
              'Inserting your hook through only one strand of the top "V"—or poking through the space between stitch posts—when a standard pattern expects both top loops.',
            whyItHappens:
              'If you look at your work from straight above instead of tilting the top edge slightly toward you, the front loop hides the back loop underneath.',
            effectOnProject:
              'Working in only one loop unintentionally leaves an unexpected horizontal ridge across your piece and makes the fabric stretchier than planned.',
            solutionSteps: [
              'Tilt the top edge of your work slightly toward your eyes so you clearly see both arms of each "V".',
              'Slide your hook tip cleanly underneath BOTH strands of that "V" before yarning over.',
            ],
            preventionTip:
              'Remember: standard crochet ALWAYS goes under both top loops unless a pattern explicitly asks for FLO (front loop only) or BLO (back loop only).',
          },
          {
            number: 9,
            title: 'Uneven Edges and Inconsistent Rows',
            whatItIs:
              'Side edges that zigzag slightly inward and outward, even when your stitch count stays correct.',
            whyItHappens:
              'Turning chains are sometimes made tighter or looser than the rest of the row, or you turn your work in opposite directions each row.',
            effectOnProject:
              'Squares and scarves look slightly wavy along the left and right borders instead of crisp and tailored.',
            solutionSteps: [
              'Turn your work consistently the exact same direction every row (like turning a page from right to left).',
              'Keep your turning chains relaxed—if a ch-3 turning chain feels bulky in double crochet, try making a slightly snugger ch-2 instead.',
              'Once finished, adding one tidy border round of single crochet around the whole piece makes edges look remarkably crisp.',
            ],
            preventionTip:
              'Do not worry about tiny natural waves while crocheting—gentle wet blocking (laying a damp swatch flat to dry) smooths edges beautifully.',
          },
          {
            number: 10,
            title: 'Not Checking the First Few Rows Carefully',
            whatItIs:
              'Rushing past the foundation chain and Rows 1–2 without checking for twisted chains or missed stitches.',
            whyItHappens:
              'Excitement to see your project grow fast makes it tempting to power through the tricky first row without pausing.',
            effectOnProject:
              'A twisted chain ring turns into a Möbius strip you cannot flatten later, and early count errors throw off the entire rest of your pattern.',
            solutionSteps: [
              'After finishing your foundation chain and Row 1, lay your piece flat on a table and count every stitch carefully.',
              'If you are joining a chain into a circle for a hat or coaster, lay the chain flat on the table like a ribbon before slip-stitching the ends together so it never twists.',
            ],
            preventionTip:
              'Treat Row 1 and Row 2 as your foundation—spend one extra calm minute checking them, and every row afterward will feel effortless.',
          },
        ],
      },
      {
        id: 'loop-visual-section',
        heading: 'Quick Visual Check: Standard Loops vs. Single Loops',
        paragraphs: [
          'Because Mistake #8 (crocheting into the wrong loops) is one of the sneakiest surprises for beginners, here is a clear look at where your hook goes for standard crochet compared to ribbed single-loop techniques:',
        ],
        visual: {
          key: 'loop-placement',
          caption:
            'Always slide your hook under BOTH strands of the top V unless a pattern specifically writes FLO (Front Loop Only) or BLO (Back Loop Only).',
        },
      },
      {
        id: 'mistakes-conclusion',
        heading: 'Be Kind to Yourself as You Learn',
        paragraphs: [
          'If you take just one comforting thought away from this guide, let it be this: making mistakes in crochet means you are actively learning. Every wavy edge, pulled-back row, and dropped loop is teaching your hands how yarn moves and how stitches sit together.',
          'Keep your stitch markers close, pause to count after every row, and never be afraid to unravel a few stitches and try again. Every single stitch gets easier than the one before it—you are doing wonderfully!',
        ],
      },
    ],
    faqSection: {
      id: 'faq',
      heading: 'Frequently Asked Questions: Fixing Crochet Mistakes',
      intro:
        'Fast answers for the most frustrating beginner crochet troubleshooting moments.',
      items: [
        {
          question: 'Why does my crochet rectangle keep getting narrower on every row?',
          answer:
            'Your project narrows when you accidentally skip the first or last stitch of a row. The final stitch often tilts downward at the corner, so clipping a locking stitch marker into both the first and last stitch of every row keeps your edges completely straight.',
        },
        {
          question: 'Why are the edges of my crochet piece flaring out wider?',
          answer:
            'Flaring edges happen when you accidentally add extra stitches—usually by crocheting into both the last stitch and the turning chain at the end of a row, or placing two stitches into one corner loop. Count your top V-loops at the end of every row to catch extras early.',
        },
        {
          question: 'How do I fix a tight foundation chain that curls up?',
          answer:
            'Make your starting foundation chain using a crochet hook that is 0.5 mm to 1.0 mm larger than the hook you plan to use for Row 1. This naturally gives your chain loops breathing room so your bottom edge lies flat.',
        },
        {
          question: 'Can you fix a crochet mistake without starting the whole project over?',
          answer:
            'Yes! Simply take your hook out of the working loop, gently pull the yarn to unravel ("frog") back only to the row where the mistake happened, insert your hook back into that open loop, and continue crocheting from there.',
        },
      ],
    },
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
