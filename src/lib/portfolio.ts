/**
 * SINGLE SOURCE OF TRUTH for every word on the page.
 */
import {
  siCplusplus,
  siCss,
  siExpo,
  siFastapi,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siMysql,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siSpringboot,
  siTypescript,
  siVite,
} from "simple-icons";
import chakamCover from "@/assets/project-chakam.png";
import edgemarketCover from "@/assets/project-edgemarket.png";
import stonewiseCover from "@/assets/project-stonewise.png";

export const name = "Mawuenam Kofi Anyawoe";
export const handle = "0xMawu";
export const email = "anyawoemprog@gmail.com";

export const socials = {
  github: "https://github.com/0xMawu",
  linkedin: "https://www.linkedin.com/in/mkanyawoe",
} as const;

/**
 * CV download.
 * `href` is served from /public: drop the PDF at public/Mawuenam_Kofi_Anyawoe_CV.pdf.
 * Until that file exists (or if it fails to load) the button falls back to `fallbackHref`.
 */
export const cv = {
  filename: "Mawuenam_Kofi_Anyawoe_CV.pdf",
  href: "/Mawuenam_Kofi_Anyawoe_CV.pdf",
  fallbackHref:
    "https://drive.google.com/file/d/1CLd2dsxHztSGkw2LItpQS5E_uwyBe7Bq/view?usp=drive_link",
} as const;

export type Tone = "ember" | "gold" | "teal" | "violet";

export type ProjectCategory = {
  id: string;
  label: string;
  tone: Tone;
};

export const projectCategories = [
  { id: "ai", label: "AI & machine learning", tone: "violet" },
  { id: "mobile", label: "Mobile apps", tone: "teal" },
  { id: "web", label: "Web platforms", tone: "ember" },
] as const satisfies readonly ProjectCategory[];

export type Project = {
  n: string;
  category: (typeof projectCategories)[number]["id"];
  title: string;
  date: string;
  image: string;
  problem: string;
  solution: string;
  tags: string[];
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    n: "01",
    category: "ai",
    title: "Chakam",
    date: "September – October 2026",
    image: chakamCover,
    problem:
      "After an event, finding your photos means opening shared links and sifting through hundreds of images.",
    solution:
      "A selfie becomes your search: facial recognition matches you to your event photos in Google Drive, turning an exhausting search into a personal collection.",
    tags: [
      "Python",
      "FastAPI",
      "Jinja2",
      "InsightFace",
      "ONNX Runtime",
      "SQLite",
      "Google Drive API",
    ],
    links: [
      { label: "Live app", url: "https://app-production-3928.up.railway.app/find/photos" },
      { label: "Source", url: "https://github.com/0xMawu/chakam" },
    ],
  },
  {
    n: "02",
    category: "mobile",
    title: "EdgeMarket",
    date: "June – September 2026",
    image: edgemarketCover,
    problem:
      "Prediction-market activity is hard to track, and testing a trader’s strategy can put real money at risk.",
    solution:
      "A mobile app brings Polymarket leaderboards and trade signals together, letting users follow traders and try their strategies with paper trading.",
    tags: ["TypeScript", "React Native", "Expo", "Java", "Spring Boot", "PostgreSQL"],
    links: [
      { label: "Source", url: "https://github.com/0xMawu/EdgeMarket_G119" },
      {
        label: "Demo APK",
        url: "https://drive.google.com/file/d/1JGr8yA5kQivuowMdUAkUwl_Fvk5rwNZ3/view?usp=drive_link",
      },
    ],
  },
  {
    n: "03",
    category: "web",
    title: "Stonewise Construction",
    date: "May – June 2026",
    image: stonewiseCover,
    problem:
      "Building from abroad makes it difficult to assess a contractor’s work and start a trusted conversation.",
    solution:
      "A clear, mobile-friendly project catalogue showcases Stonewise’s construction work in Ghana, with direct enquiries and a resilient contact form.",
    tags: ["HTML5", "CSS3", "JavaScript", "Formspree"],
    links: [
      { label: "Live site", url: "https://stonewise.vercel.app/" },
      { label: "Source", url: "https://github.com/0xMawu/stonewise" },
    ],
  },
];

export type ExperienceItem = {
  kind: string;
  tone: Tone;
  role: string;
  org: string;
  date: string;
  body: string;
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    kind: "Education",
    tone: "gold",
    role: "BSc Computer Science",
    org: "KNUST, Kumasi · First Class Honours",
    date: "2025 – 2028 (expected)",
    body: "Studying the foundations of computing, from algorithms and data structures to software systems, with a growing focus on AI/ML and automation.",
    tags: ["Algorithms", "Software systems", "AI/ML"],
  },
  {
    kind: "Research",
    tone: "violet",
    role: "Research Assistant",
    org: "Bayes Institute",
    date: "2024 – Present",
    body: "Conducting behavioural research on social structures and student hierarchies to inform institutional policy, and developing evidence-based intervention frameworks that improve student welfare and prevent bullying.",
    tags: ["Behavioural research", "Policy", "Student welfare"],
  },
  {
    kind: "Internship",
    tone: "ember",
    role: "Software Developer Intern",
    org: "Stonewise Construction",
    date: "May – June 2026",
    body: "Ghanaians living abroad often want to build a home back home, but struggle to find someone they can trust to oversee the work. I designed and built a client-facing website that brings the building site to them, sharing live photo and video updates of construction progress so families can follow every stage with confidence, wherever they are.",
    tags: ["Product thinking", "Web development", "Client trust"],
  },
  {
    kind: "Internship",
    tone: "teal",
    role: "Software Engineering Intern",
    org: "DecodeLabs",
    date: "November – December 2025",
    body: "Built an e-commerce app that brings authentic Ghanaian goods to people living abroad. I developed full-stack features, building responsive interfaces and backend services. Integrated REST APIs, implemented authentication and managed data flow between frontend and backend, then debugged and optimised performance for reliability and a better user experience.",
    tags: ["E-commerce", "Full-stack", "REST APIs", "Authentication", "Performance"],
  },
  {
    kind: "Achievement",
    tone: "gold",
    role: "Overall Best Student",
    org: "Akosombo International School",
    date: "Mock 1 - 2024",
    body: "Attained the highest overall score in the year group.",
    tags: ["Academic excellence"],
  },
  {
    kind: "Leadership",
    tone: "ember",
    role: "General Secretary, Students Representative Council",
    org: "Akosombo International School",
    date: "2022 – 2024",
    body: "Directed administrative operations, official correspondence and records for a student body of 800+. Orchestrated logistics and communications for 5+ major student programmes, lifting participation, and represented students to the administration, personally leading the successful campaign to lift a long-standing restriction on girls braiding their hair.",
    tags: ["Leadership", "Advocacy", "Operations"],
  },
  {
    kind: "Education",
    tone: "teal",
    role: "WASSCE, General Science",
    org: "Akosombo International School",
    date: "2022 – 2024",
    body: "Completed senior high school in General Science.",
    tags: ["Science"],
  },
];

/** Technologies shown in the toolkit rail (brand icons from simple-icons). */
export const toolkit = [
  siJavascript,
  siTypescript,
  siPython,
  siCplusplus,
  siOpenjdk,
  siHtml5,
  siCss,
  siReact,
  siExpo,
  siSpringboot,
  siFastapi,
  siPostgresql,
  siMysql,
  siVite,
  siFigma,
  siGit,
];
