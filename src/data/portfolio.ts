export interface NavItem {
  code: string;
  label: string;
  href: string;
}

export interface RoleTrack {
  side: "A" | "B";
  number: string;
  role: string;
  timecode: string;
  note: string;
}

export interface DesignProject {
  id: string;
  title: string;
  client: string;
  year: string;
  role: string;
  tools: string;
  rationale: string;
  alt: string;
  coverSrc: string;
  processItems: {
    label: string;
    src: string;
    alt: string;
  }[];
  swatches: {
    name: string;
    hex: string;
  }[];
  musicLink?: {
    label: string;
    href: string;
  };
  rightsNote?: string;
}

export interface TapeLogEntry {
  title: string;
  bpm: number;
  key: string;
  collaborators: string;
  mood: string;
}

export interface VoiceClip {
  id: string;
  title: string;
  category: "Spoken word" | "Commercial and narrative" | "Character and accent";
  duration: string;
  size: string;
  audioSrc: string;
  transcript: string;
  accentNote?: string;
}

export interface CreditRow {
  collaborator: string;
  role: string;
  project: string;
  href: string;
}

export const SITE = {
  name: "Yashwi Jain",
  handle: "@yashwi.wav",
  domain: "yashwi.com",
  title: "Yashwi Jain (@yashwi.wav) | Designer, Singer, Voice",
  description:
    "Designer and singer in Mumbai and Pune. Cover art, vocal features, and voiceover.",
  positioning: "Designer and singer, Mumbai / Pune. Covers, features, voice.",
  footerMeta: "Yashwi Jain",
  // Assembled at click time in BiltyBuilder so the raw address is absent from static HTML.
  contactUser: "hello",
  contactDomain: "yashwi.com",
  social: {
    instagram: "https://instagram.com/yashwi.wav",
    spotify: "https://open.spotify.com/album/1XZ3gLRasxUKi3GJYPvUQ2",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { code: "01", label: "INDEX", href: "/" },
  { code: "02", label: "DESIGN", href: "/design" },
  { code: "03", label: "MUSIC", href: "/music" },
  { code: "04", label: "ABOUT", href: "/about" },
];

export const ROLE_TRACKS: RoleTrack[] = [
  {
    side: "A",
    number: "01",
    role: "Singer",
    timecode: "02:48",
    note: "Warm, close-mic vocals for indie features, hooks, and acoustic arrangements.",
  },
  {
    side: "A",
    number: "02",
    role: "Designer",
    timecode: "03:12",
    note: "Single covers, visual identities, and type systems built to survive 64 px streaming queues.",
  },
  {
    side: "A",
    number: "03",
    role: "Somewhat songwriter",
    timecode: "01:55",
    note: "Half-finished voice memos that occasionally turn into full verses.",
  },
  {
    side: "B",
    number: "04",
    role: "Wannabe voice actor",
    timecode: "00:52",
    note: "Narrative reads, dry comedy, and character takes delivered in clean 48 kHz WAV.",
  },
  {
    side: "B",
    number: "05",
    role: "Professional British accent speaker",
    timecode: "00:38",
    note: "RP and London conversational cadence on cue, switchable on the Voice page.",
  },
  {
    side: "B",
    number: "06",
    role: "Part-time Tempo-driver",
    timecode: "04:04",
    note: "Moving creative cargo between Mumbai and Pune. Consignment slips issued on About.",
  },
];

export const CONTENTS_INDEX = [
  {
    number: "02",
    title: "Design",
    descriptor: "Cover art and visual work",
    href: "/design",
  },
  {
    number: "03",
    title: "Music",
    descriptor: "still so far, lyrics, and tape log",
    href: "/music",
  },
];

export const FEATURED_RELEASE = {
  title: "still so far",
  artists: "Yashwi Jain, Sand Jar, @plslilhelp",
  year: "2025",
  spotifyAlbumId: "1XZ3gLRasxUKi3GJYPvUQ2",
  spotifyUrl: "https://open.spotify.com/album/1XZ3gLRasxUKi3GJYPvUQ2",
  coverSrc: "/covers/still-so-far.svg",
  coverAlt: "still so far single cover showing muted charcoal grain and serif title typography",
  previewAudioSrc: "/audio/still-so-far-preview.wav",
  previewDuration: "0:32",
  previewSize: "410 KB",
};

export const DESIGN_PROJECTS: DesignProject[] = [
  {
    id: "still-so-far",
    title: "still so far",
    client: "Self / Sand Jar / @plslilhelp",
    year: "2025",
    role: "Art direction, typography, cover layout",
    tools: "Figma, Illustrator, analog paper scan",
    rationale:
      "Built around quiet negative space and a worn sleeve spine so the title stays legible at 64 px in a release radar list.",
    alt: "still so far single cover featuring dark charcoal background, off-white serif lettering, and subtle sleeve crease",
    coverSrc: "/covers/still-so-far.svg",
    processItems: [
      {
        label: "Direction A (rejected)",
        src: "/covers/process-still-a.svg",
        alt: "Early rejected layout with centered stacked sans-serif type",
      },
      {
        label: "Type scale study",
        src: "/covers/process-still-b.svg",
        alt: "Type spacing comparison at 300 px and 64 px",
      },
    ],
    swatches: [
      { name: "Canvas", hex: "#0B0B0D" },
      { name: "Sleeve", hex: "#17171C" },
      { name: "Bone", hex: "#F3EFEA" },
      { name: "Signal", hex: "#4FB38C" },
    ],
    musicLink: {
      label: "Hear still so far on Music",
      href: "/music",
    },
  },
  {
    id: "azadi-study",
    title: "Azadi Records / @thedizlaw",
    client: "Azadi Records (Roster Cover)",
    year: "2025",
    role: "Cover art and typography",
    tools: "Photoshop, Illustrator",
    rationale:
      "High-contrast stencil weight paired with tight mono track metadata to hold punch on small mobile lock screens.",
    alt: "Cover artwork for Azadi Records and @thedizlaw using stark cream and terracotta blocks on deep black",
    coverSrc: "/covers/azadi-study.svg",
    processItems: [
      {
        label: "Color study",
        src: "/covers/process-azadi-a.svg",
        alt: "Terracotta and charcoal ink contrast test",
      },
      {
        label: "Back sleeve grid",
        src: "/covers/process-azadi-b.svg",
        alt: "12-column mono credit alignment test",
      },
    ],
    swatches: [
      { name: "Ink", hex: "#0E0E11" },
      { name: "Terracotta", hex: "#C96A4B" },
      { name: "Paper", hex: "#F3EFEA" },
      { name: "Slate", hex: "#9A958E" },
    ],
    rightsNote: "Credit wording pending written sign-off from Azadi Records and @thedizlaw.",
  },
  {
    id: "andhbhakt",
    title: "Andhbhakt",
    client: "Self-directed editorial cover",
    year: "2025",
    role: "Concept, illustration, typography",
    tools: "Ink scan, Illustrator, Figma",
    rationale:
      "A deliberate political editorial piece exploring blind certainty through fractured newspaper columns and redacted serif forms.",
    alt: "Editorial cover art titled Andhbhakt with fractured serif typography and redaction bars on off-white paper",
    coverSrc: "/covers/andhbhakt.svg",
    processItems: [
      {
        label: "Redaction grid",
        src: "/covers/process-andh-a.svg",
        alt: "Early black-bar redaction rhythm study",
      },
      {
        label: "Serif distortion",
        src: "/covers/process-andh-b.svg",
        alt: "High-contrast serif cut test",
      },
    ],
    swatches: [
      { name: "Newsprint", hex: "#EAE4DA" },
      { name: "Redaction", hex: "#121215" },
      { name: "Stamp", hex: "#C96A4B" },
      { name: "Ash", hex: "#6F6B65" },
    ],
  },
];

export const LYRIC_CARD = {
  title: "still so far",
  coWriter: "Yashwi Jain, Sand Jar, @plslilhelp",
  note: "Lyrics for still so far.",
  lines: [
    "I know I'm here but I wish",
    "You told me where I am",
    "This place is who I was",
    "We were where I am",
    "You're in the coves of my brain",
    "Where this withered away",
    "Your eyes pierce through the decays",
    "But you're so far",
    "So far (so far)",
    "So far away (so far away)",
    "I ask all these questions",
    "You lie next to me but you're clothed",
    "I wait to hear my answer",
    "Tell me how good I made you feel",
    "Tell me how I could keep this here",
    "Tell me where this good is at home now",
    "No I will wait",
    "I'm not in your ear (this inches to me)",
    "An inch is all you give me",
    "You're in the coves of my brain",
    "Where I gave you my place",
    "Your eyes pierce through the decays",
    "You're still so far",
    "So far (so far)",
    "So far away (so far away)",
    "So far (so far away)",
    "So far away (so far away)",
    "The rest of me",
    "The best of you",
    "Is what I vested in",
    "The death of me",
    "The birth of you",
    "Is how I rested",
  ],
};

export const TAPE_LOG: TapeLogEntry[] = [
  {
    title: "still so far",
    bpm: 92,
    key: "F# minor",
    collaborators: "Sand Jar, @plslilhelp",
    mood: "late-night, acoustic, unhurried",
  },
  {
    title: "toothbrush song (demo)",
    bpm: 84,
    key: "C major",
    collaborators: "@mdfahadd10",
    mood: "dry wit, bedroom, sparse",
  },
  {
    title: "pune expressway loop 04",
    bpm: 108,
    key: "D minor",
    collaborators: "Solo",
    mood: "percussive, vocal chop, humid",
  },
];

export const VOICE_REEL = {
  id: "voice-reel-2025",
  title: "2025 Commercial, Narrative and Character Reel",
  duration: "0:54",
  size: "680 KB",
  audioSrc: "/audio/voice-reel.wav",
  transcript:
    "Hi, I am Yashwi. From warm conversational brand reads in Mumbai English, to crisp British RP narration, to dry deadpan characters.",
};

export const VOICE_CLIPS: VoiceClip[] = [
  {
    id: "clip-spoken",
    title: "Monsoon platform announcement",
    category: "Spoken word",
    duration: "0:24",
    size: "310 KB",
    audioSrc: "/audio/clip-spoken.wav",
    transcript:
      "The 7:14 fast local is running twelve minutes behind schedule. Stand clear of the yellow line and mind your chai.",
  },
  {
    id: "clip-commercial",
    title: "Independent coffee roaster spot",
    category: "Commercial and narrative",
    duration: "0:28",
    size: "360 KB",
    audioSrc: "/audio/clip-commercial.wav",
    transcript:
      "Roasted in small batches before the city wakes up. Nosyrup, no theater, just a cup that tastes like where it grew.",
  },
  {
    id: "clip-character",
    title: "Polite British gallery curator",
    category: "Character and accent",
    duration: "0:22",
    size: "285 KB",
    audioSrc: "/audio/clip-character.wav",
    accentNote: "RP / London conversational",
    transcript:
      "Oh, lovely. Do step a fraction to your left, darling. The minimalist canvas is rather sensitive about shadows.",
  },
];

export const VOICE_COPY_MODES = {
  neutral: {
    badge: "NEUTRAL / STUDIO",
    heading: "Voiceover and Accent Reads",
    subheading:
      "Clean, close-mic voice delivery for commercials, narration, and character work. Recorded in a treated room at 48 kHz / 24 bit.",
    reelLabel: "Featured 54s Reel",
    factsTitle: "Delivery Specifications",
  },
  british: {
    badge: "BRITISH MODE / EN-GB",
    heading: "Have a Listen, Darling",
    subheading:
      "Posh-adjacent RP and brisk London cadence on tap. Recorded in a properly quiet room at 48 kHz / 24 bit, no faff.",
    reelLabel: "The Main Reel (54s, Do Press Play)",
    factsTitle: "Technical Particulars",
  },
} as const;

export const VOICE_FACTS = [
  { label: "Languages", value: "English (Indian, Neutral, British RP), Hindi" },
  { label: "Turnaround", value: "24 to 48 hours for standard scripts" },
  { label: "Delivery format", value: "WAV 48 kHz / 24 bit mono or stereo" },
  { label: "Recording setup", value: "Treated home booth, close-mic condenser" },
];

export const ABOUT_BIO = [
  "Yashwi Jain works between Mumbai and Pune as a visual designer, vocalist, and voice actor. Her design practice focuses on single covers, release identities, and typography built to stay sharp from a 3000 px sleeve down to a 64 px streaming queue.",
  "On the music side, she writes and sings close-mic indie tracks and collaborates with producers on vocal features. For voiceover, she records commercial, narrative, and character reads from a treated home setup with 24 to 48 hour turnaround.",
];

export const COMMISSION_STEPS = [
  {
    step: "01",
    title: "Send the bilty",
    detail: "Share scope, timeline, and reference links using the slip below.",
  },
  {
    step: "02",
    title: "Confirm slot and fee",
    detail: "Reply within 24 hours with availability, flat quote, and milestones.",
  },
  {
    step: "03",
    title: "Deliverables",
    detail: "Cover art in 3000 px + 64 px checks, or 48 kHz / 24 bit WAV stems.",
  },
];

export const CREDITS_DIRECTORY: CreditRow[] = [
  {
    collaborator: "Sand Jar",
    role: "Production / Arrangement",
    project: "still so far",
    href: "https://open.spotify.com/album/1XZ3gLRasxUKi3GJYPvUQ2",
  },
  {
    collaborator: "@plslilhelp",
    role: "Co-artist / Production",
    project: "still so far",
    href: "https://open.spotify.com/album/1XZ3gLRasxUKi3GJYPvUQ2",
  },
  {
    collaborator: "Azadi Records / @thedizlaw",
    role: "Label / Artist",
    project: "Cover design",
    href: "https://instagram.com/yashwi.wav",
  },
  {
    collaborator: "@mdfahadd10",
    role: "Co-writer",
    project: "toothbrush song (demo)",
    href: "https://instagram.com/yashwi.wav",
  },
];

export const BILTY_TAGS = [
  "Cover art / visual identity",
  "Vocal feature",
  "Voiceover / accent gig",
  "Just saying hi",
] as const;

export const BUDGET_BUCKETS = [
  "Under ₹15,000",
  "₹15,000 to ₹35,000",
  "₹35,000+",
  "Open to discuss",
] as const;
