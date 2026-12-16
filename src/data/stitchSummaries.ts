import { RouteStitchId } from '../config/routes';

export interface StitchSummaryItem {
  id: RouteStitchId;
  name: string;
  abbreviation: string;
  difficulty: 'Beginner' | 'Beginner to Intermediate';
  oneLineSummary: string;
  imageUrl: string;
  imageAlt: string;
}

export const STITCH_SUMMARIES: StitchSummaryItem[] = [
  {
    id: 'ch',
    name: 'Chain Stitch',
    abbreviation: 'ch',
    difficulty: 'Beginner',
    oneLineSummary:
      'Connected loops that form the starting foundation of almost every crochet project.',
    imageUrl: '/src/assets/images/stitch_chain_single_1797388890766.jpg',
    imageAlt:
      'Close-up overhead photograph of a single narrow horizontal dusty pink crochet chain (ch) of connected V-shaped loops ending on a wooden crochet hook on cream linen.',
  },
  {
    id: 'sl-st',
    name: 'Slip Stitch',
    abbreviation: 'sl st',
    difficulty: 'Beginner',
    oneLineSummary:
      'A flat, low-profile stitch used to join rounds and tidy up edges.',
    imageUrl: '/src/assets/images/stitch_slip_stitch_v3_1797392638435.jpg',
    imageAlt:
      'Close-up macro photograph of a flat, thin dusty pink slip stitch (sl st) seam worked flush along the top of a cream single crochet swatch with a wooden crochet hook.',
  },
  {
    id: 'sc',
    name: 'Single Crochet',
    abbreviation: 'sc',
    difficulty: 'Beginner',
    oneLineSummary:
      'A short, sturdy stitch that builds neat, solid fabric with tiny gaps.',
    imageUrl: '/src/assets/images/stitch_single_crochet_1797388385119.jpg',
    imageAlt:
      'Close-up photograph of a square sage green single crochet swatch showing tight, neat rows beside a wooden crochet hook on cream linen.',
  },
  {
    id: 'hdc',
    name: 'Half Double Crochet',
    abbreviation: 'hdc',
    difficulty: 'Beginner',
    oneLineSummary:
      'A medium-height stitch that creates soft, cozy fabric with even rows.',
    imageUrl: '/src/assets/images/stitch_half_double_crochet_v3_1797392638929.jpg',
    imageAlt:
      'Close-up photograph of a pastel lavender Half Double Crochet (hdc) swatch showing medium-height three-strand vertical stitch posts and subtle horizontal third-loop lines between rows beside a wooden hook.',
  },
  {
    id: 'dc',
    name: 'Double Crochet',
    abbreviation: 'dc',
    difficulty: 'Beginner',
    oneLineSummary:
      'A taller classic stitch that works up fast into soft, flexible fabric.',
    imageUrl: '/src/assets/images/stitch_double_crochet_1797388387412.jpg',
    imageAlt:
      'Close-up photograph of a dusty pink double crochet swatch showing tall vertical stitch posts with subtle airy spacing beside a walnut crochet hook.',
  },
  {
    id: 'tr',
    name: 'Treble Crochet',
    abbreviation: 'tr',
    difficulty: 'Beginner to Intermediate',
    oneLineSummary:
      'An extra-tall stitch made with two yarn overs for breezy, open fabric.',
    imageUrl: '/src/assets/images/stitch_treble_crochet_1797388387232.jpg',
    imageAlt:
      'Close-up photograph of a soft cream-oat treble crochet swatch showing tall, open, twisted vertical posts with wide spaces between stitches beside a wooden hook.',
  },
];
