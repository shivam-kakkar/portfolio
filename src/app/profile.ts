export const resume = "/Shivam-Kakkar-Resume.pdf";
export const email = "shivamkakkar4@gmail.com";

export const experience = [
  {
    company: "ThinkJS Private Limited",
    role: "Software Development Engineer (SDE 2)",
    period: "Feb 2022 – Present",
    location: "Bengaluru, Karnataka",
    summary:
      "I lead backend development for Evality, an AI hiring platform. At ThinkJS, I’ve also built travel and counselling apps and led the release of an e-learning app on iOS and Android.",
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst Trainee",
    period: "Aug 2021 – Jan 2022",
    location: "Pune, Maharashtra",
    summary:
      "I worked on Comcast’s sign-up and login flows, connected React pages to REST APIs and improved Express endpoints backed by SQL Server.",
  },
];

export const projects = [
  {
    name: "Evality",
    category: "AI hiring platform",
    url: "https://app.evality.co",
    tools: ["TypeScript", "React", "Node.js", "PostgreSQL", "Redis", "BullMQ"],
    summary:
      "I built queues to route candidate calls, integrated recruiter calendars for interview scheduling and used row-level locking to keep recurring payments consistent.",
  },
  {
    name: "Spontaa",
    category: "AI travel planner",
    tools: ["Node.js", "Express", "MongoDB", "Algolia"],
    summary:
      "I designed the backend for itinerary planning, indexed locations in Algolia and added driving, walking and transit routes with Google’s Route Matrix API.",
  },
  {
    name: "KnowThyWithin",
    category: "Mental health and counselling",
    url: "https://www.knowthywithin.com",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "AWS", "Razorpay"],
    summary:
      "I built tools for managing users and offers, added email and SMS notifications and set up server-side payment verification for interrupted checkouts.",
  },
  {
    name: "Lifedemy",
    category: "Mobile learning",
    url: "https://www.lifedemy.in",
    tools: ["React Native", "Amazon Chime", "AWS Lambda", "PostgreSQL"],
    summary:
      "I led development and store releases for iOS and Android. I built video playback that remembers where students left off and integrated live sessions with instructors.",
  },
];

export const skills = [
  ["Languages", "TypeScript", "JavaScript", "Python"],
  ["Web & mobile", "React", "React Native", "Next.js", "Redux"],
  [
    "Backend & data",
    "Node.js",
    "Express",
    "FastAPI",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "BullMQ",
  ],
  [
    "AWS",
    "Lambda",
    "S3",
    "RDS",
    "EC2",
    "Elastic Beanstalk",
    "SES",
    "SNS",
    "API Gateway",
    "CodePipeline",
  ],
  [
    "Developer tools",
    "Git",
    "Postman",
    "Docker",
    "pgAdmin",
    "GitHub Actions",
    "Jest",
  ],
  ["AI tools", "Codex", "Claude Code", "GitHub Copilot"],
];
