export type SystemIconKey = 'sleep' | 'dreams' | 'circadian' | 'knowing';
export type CardTone = 'lavender' | 'plum';
export type MechanismIconKey =
  | 'brain'
  | 'fruit'
  | 'barrier'
  | 'molecule'
  | 'capsules'
  | 'water';

export interface SystemCardItem {
  id: string;
  icon: SystemIconKey;
  tone: CardTone;
  title: string;
  body: string;
}

export interface MechanismIconItem {
  id: string;
  icon: MechanismIconKey;
  label: string;
}

export const PAGE_CONTENT = {
  brand: {
    house: 'PEPTIQUES',
    product: 'HARITAKI',
    subtitle: 'Third Eye',
    capsuleCount: '60 CAPSULES',
  },
  hero: {
    headlineTop: 'It Weighs Less Than',
    headlineHighlight: 'A Raindrop',
    subheadline: 'But it controls Everything.',
    paragraphs: [
      'There is an organ in the exact center of your brain that weighs 0.1 grams. Smaller than a grain of rice. Lighter than a single drop of water.',
      "You cannot feel it. You have never seen it on an X-ray. No doctor has ever pointed to it and said, 'this is the one we need to talk about.'",
      'It is called the pineal gland. And it runs more of your life than you realize.',
    ],
    paragraphTwoLead:
      'You cannot feel it. You have never seen it on an X-ray. No doctor has ever pointed to it and said,',
    paragraphTwoQuote: "'this is the one we need to talk about.'",
    brainImage: {
      src: '/images/hero-pineal-brain.jpg',
      alt: 'Glowing blue and violet anatomical side-view brain illustration with a magnified golden-amber pineal gland in the center',
    },
    callout: {
      title: 'PINEAL GLAND',
      subtitle: '(endocrine structure)',
    },
    ctaLabel: 'Try Haritaki',
  },
  systems: {
    headingPrimary: 'One Organ.',
    headingSecondary: 'Four Systems You Thought Were Separate.',
    cards: [
      {
        id: 'sleep',
        icon: 'sleep',
        tone: 'lavender',
        title: 'Your Sleep.',
        body: 'The pineal gland produces melatonin. Not a supplement version. Your own. The signal that tells every cell in your body it is time to shut down, repair, and restore. When this organ struggles, sleep becomes shallow. You wake up tired without knowing why.',
      },
      {
        id: 'dreams',
        icon: 'dreams',
        tone: 'plum',
        title: 'Your Dreams.',
        body: 'Melatonin does not just put you to sleep. It determines the depth of your sleep cycles. Deep enough, and you dream. Not deep enough, and your nights are blank. That is not insomnia. That is a gland that cannot do its job.',
      },
      {
        id: 'circadian',
        icon: 'circadian',
        tone: 'lavender',
        title: 'Your Circadian Rhythm.',
        body: 'The pineal gland is the only organ in the brain that responds directly to light. It tracks the sun. It knows what time it is without a clock. When it is compromised, your body loses its internal schedule. You feel tired at noon and wired at midnight.',
      },
      {
        id: 'knowing',
        icon: 'knowing',
        tone: 'plum',
        title: 'Your Inner Knowing.',
        body: 'Every ancient tradition on earth placed awareness, intuition, and spiritual perception in the center of the forehead. Directly above where the pineal gland sits. They did not have MRI machines. They still found it.',
      },
    ] satisfies SystemCardItem[],
    ctaLabel: 'Try Haritaki',
  },
  calcification: {
    headingLead: 'Something The',
    headingPrefix: 'Size Of',
    headingHighlight: 'A Rice Grain.',
    headingItalic: 'Buried Under Decades Of Calcium.',
    riceLabel: 'Grain of rice',
    riceSublabel: '(white, short grain)',
    brainImage: {
      src: '/images/calcified-brain-top.jpg',
      alt: 'Glowing purple top-down anatomical brain illustration showing the pineal gland at the core next to a short-grain white rice comparison',
    },
    paragraphs: [
      'The pineal gland accumulates more fluoride than any other soft tissue in the human body. Every glass of tap water. Every tube of toothpaste. Year after year, calcium fluoride deposits build on the gland like sediment on a riverbed.',
      'By age 40, most adults have a pineal gland that is partially calcified. By 60, it can show up as a hard white spot on a brain scan.',
    ],
    pullQuote: 'The organ did not fail. It got buried.',
    closingParagraph:
      'That is why your sleep changed. That is why the dreams stopped. That is why the mornings feel flat and the nights feel hollow. The smallest organ in your brain has been slowly walled off from doing the only job it has.',
    lifestyleImage: {
      src: '/images/morning-woman.jpg',
      alt: 'Smiling woman sitting up in bed stretching her arms in soft warm morning sunlight',
    },
  },
  bloodBrainBarrier: {
    headingLine1: 'Almost Nothing Crosses',
    headingLine2: 'The Blood-Brain Barrier.',
    headingItalic: 'This Does.',
    paragraphs: [
      'Your brain has a security system. The blood-brain barrier filters out nearly everything you swallow before it reaches brain tissue. That is why most supplements never arrive where they claim to work.',
      "Chebulinic Acid is different. It is the active compound in Haritaki, an Ayurvedic fruit used for over 5,000 years. It crosses the blood-brain barrier, binds to the calcium fluoride deposits on the pineal gland, and carries them out through the body's natural elimination.",
    ],
    mechanismIcons: [
      { id: 'brain', icon: 'brain', label: 'Brain tissue protection' },
      { id: 'fruit', icon: 'fruit', label: 'Ayurvedic Haritaki fruit' },
      { id: 'barrier', icon: 'barrier', label: 'Crosses blood-brain barrier' },
      { id: 'molecule', icon: 'molecule', label: 'Binds calcium fluoride deposits' },
      { id: 'capsules', icon: 'capsules', label: 'Two capsules before bed' },
      { id: 'water', icon: 'water', label: 'Taken with warm water' },
    ] satisfies MechanismIconItem[],
    summary:
      'Not a flush. Not a detox. A slow, specific removal of what does not belong on the most important organ in your brain.',
    ritual: 'Two capsules before bed with warm water. That is the whole ritual.',
    ctaLabel: 'Try Haritaki',
  },
  productClosing: {
    productImage: {
      src: '/images/haritaki-pouch.jpg',
      alt: 'PEPTIQUES HARITAKI Third Eye 60 Capsules matte purple standing supplement pouch with golden eye emblem surrounded by capsules and Haritaki fruits',
    },
    headingLine1: 'You Will Not Feel It In Your Brain.',
    headingItalic: 'You Will Feel It In Your Morning.',
    paragraphs: [
      "Nobody wakes up and says 'my pineal gland feels better.' That is not how it works.",
      'You notice the sleep got deeper. Then you notice you dreamed. Then you notice the mornings feel different. Not caffeinated. Not forced. Just right.',
    ],
    pullQuote:
      'That is what happens when something the size of a rice grain starts doing its job again.',
    ctaLabel: 'Support The Organ That Runs Your Night',
    sleepingImage: {
      src: '/images/peaceful-man.jpg',
      alt: 'Man sleeping peacefully under a soft blanket in tranquil dark blue twilight bedroom light',
    },
    psNote:
      'P.S. Most people feel sleep shift first, usually within the first week. The dreams follow. Give it through night 14 before you decide anything. A grain of rice does not announce itself. You just wake up one morning and something is there that was not there before.',
  },
} as const;
