export type ModelName = "box" | "pawn" | "drum";

export type Project = {
  slug: string;
  name: string;
  /** 3D object that stands for the project in the hero and on its page. */
  model: ModelName;
  year: number;
  summary: string;
  intro: string;
  details: { title: string; body: string }[];
  tools: string[];
  repo: string;
  /** Served from /public/demos, so the demo ships with this site. */
  demo: string;
  image: { finished: string; wireframe: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "move-it",
    name: "Move It",
    model: "box",
    year: 2025,
    summary: "A landing page for a moving company, built to get visitors to ask for a quote.",
    intro:
      "Moving day is stressful enough, so the page gets to the point: what the company does, why to trust it, and a quote button you see before you scroll. It sits on Bootstrap’s grid in a dark theme.",
    details: [
      {
        title: "The quote button comes first",
        body: "A headline, a short pitch and two buttons sit above the photo, so the next step is visible straight away.",
      },
      {
        title: "Three reasons, side by side",
        body: "Professional, Countrywide and Personal Touch share a row on wide screens and stack into one column on smaller ones.",
      },
      {
        title: "A menu that closes itself",
        body: "On a phone, tapping Home scrolls to the top and closes the open menu in the same step.",
      },
      {
        title: "Photo carousel",
        body: "Three photos, with arrows and position markers to move between them.",
      },
    ],
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    repo: "https://github.com/merdikaa/move-page",
    demo: "/demos/move-it/index.html",
    image: {
      finished: "/projects/move-it.webp",
      wireframe: "/projects/move-it-wireframe.svg",
      alt: "Move It home page: the headline Move With Joy, a short pitch, two buttons and a photo of a moving truck.",
    },
  },
  {
    slug: "chess-academy",
    name: "Chess Academy",
    model: "pawn",
    year: 2025,
    summary: "A landing page for an online chess course, from first lessons to private coaching.",
    intro:
      "The page opens on a full-height photo of a board, then explains the course, quotes Garry Kasparov and lays out three plans. It is HTML, CSS and Bootstrap only, with no JavaScript to load.",
    details: [
      {
        title: "Readable over a photo",
        body: "Two dark gradients sit between the photo and the headline to keep the white text legible. On phones they are redrawn to run from top to bottom.",
      },
      {
        title: "A headline that scales",
        body: "The title size is set with CSS clamp(), so it grows with the window between a fixed minimum and maximum.",
      },
      {
        title: "Three plans at a glance",
        body: "Gold, Platinum and Diamond share one card layout. The top plan gets a dark header and border so it stands out.",
      },
    ],
    tools: ["HTML", "CSS", "Bootstrap"],
    repo: "https://github.com/merdikaa/chess-page",
    demo: "/demos/chess-academy/index.html",
    image: {
      finished: "/projects/chess-academy.webp",
      wireframe: "/projects/chess-academy-wireframe.svg",
      alt: "Chess Academy home page: the headline Your Path to Becoming a Chess Grandmaster Starts Here over a photo of a chess board.",
    },
  },
  {
    slug: "drum-bass",
    name: "Drum Bass",
    model: "drum",
    year: 2025,
    summary: "A seven-piece drum kit you play from the keyboard.",
    intro:
      "Press W, A, S, D, J, K or L and the matching drum sounds and flashes. I built it in plain JavaScript to practise event handling and playing audio in the browser.",
    details: [
      {
        title: "Keys and clicks work the same",
        body: "A key press and a mouse click call the same two functions: one plays the sound, the other animates the pad.",
      },
      {
        title: "Feedback you can see",
        body: "Each hit dims its pad for a tenth of a second, so you can tell which drum you struck.",
      },
      {
        title: "No libraries",
        body: "One page, one stylesheet and one short script. There is nothing to install or build.",
      },
    ],
    tools: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/merdikaa/drum-page",
    demo: "/demos/drum-bass/index.html",
    image: {
      finished: "/projects/drum-bass.webp",
      wireframe: "/projects/drum-bass-wireframe.svg",
      alt: "Drum Bass page: the title above a row of seven drum pads labelled w, a, s, d, j, k and l.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The project after this one, wrapping round to the first. */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
