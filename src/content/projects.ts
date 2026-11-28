export interface Project {
  slug: string;
  title: string;
  client?: string;
  category: string;
  description: string;
  challenge: string;
  scope: readonly string[];
  approach: string;
  technologies?: string[];
  image: string;
  thumbnail?: string;
  gallery?: { src: string; caption: string }[];
  url: string;
}
export const projects: Project[] = [
  {
    slug: "blueprint",
    title: "Blueprint",
    client: "Blueprint Group",
    category: "Web design & development",
    description:
      "A digital home for architecture, construction and renovation in the Cayman Islands.",
    challenge:
      "How do you present the range of a building practice while giving each project room to speak?",
    scope: ["Service navigation", "Project gallery"],
    approach:
      "The website pairs completed work with distinct service pages. Visitors can start with a building that interests them, or move straight to the expertise they need.",
    image: "/projects/blueprint.webp",
    thumbnail: "/projects/blueprint-small.webp",
    gallery: [
      {
        src: "/projects/blueprint-detail.webp",
        caption:
          "Blueprint’s project index introduces the building work through photography.",
      },
    ],
    url: "https://blueprint.ky",
  },
  {
    slug: "dembassy",
    title: "Dembassy",
    category: "Website redesign concept",
    description:
      "A service directory and booking journey for people navigating Cayman immigration and business services.",
    challenge:
      "How can visitors find the right service when several application paths sound similar?",
    scope: ["Service directory", "Appointment journey"],
    approach:
      "The redesign concept groups practical services together and makes the booking path visible. Visitors can find help with immigration, passports and corporate matters from the same starting point.",
    image: "/projects/dembassy.webp",
    thumbnail: "/projects/dembassy-small.webp",
    gallery: [
      {
        src: "/projects/dembassy-detail.webp",
        caption:
          "The Dembassy services page helps visitors choose a route through the practice’s offerings.",
      },
    ],
    url: "https://dembassy.ky",
  },
];
export const services = [
  {
    title: "Web design & development",
    body: "Give people a clear route from their first visit to their next step.",
    detail:
      "We shape the content, design the interface and build responsive pages around what your visitors need to do.",
  },
  {
    title: "Software development",
    body: "Make the tools your team uses fit the way it works.",
    detail:
      "We map the handoffs, repeated tasks and decisions in a workflow before designing software to support it.",
  },
  {
    title: "Digital marketing",
    body: "Help the right people discover your business and understand its value.",
    detail:
      "We connect audience research, messaging and campaign decisions, then use performance data to refine the next round.",
  },
];
export const approach = [
  [
    "Create.",
    "Start with a real business need. Shape the idea, design the experience and build it together.",
  ],
  [
    "Refine.",
    "Test how it feels to use. Improve the details that affect speed, clarity and confidence.",
  ],
  [
    "eXpand.",
    "Connect the work with a wider audience through focused strategy and marketing.",
  ],
];
