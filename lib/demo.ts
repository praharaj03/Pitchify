import type { AuthorProfile, StartupDetails } from "./startup-types";

const founders: AuthorProfile[] = [
  { _id: "demo-author-maya", name: "Maya Chen", username: "mayabuilds", image: "/demo/avatar-maya.svg", bio: "Demo founder. Turning complex workflows into simple, useful products." },
  { _id: "demo-author-arjun", name: "Arjun Mehta", username: "arjunmakes", image: "/demo/avatar-arjun.svg", bio: "Demo founder. Building thoughtful technology for a better everyday." },
  { _id: "demo-author-zara", name: "Zara Williams", username: "zaracreates", image: "/demo/avatar-zara.svg", bio: "Demo founder. Curious about design, education, and the future of work." },
];

const concepts = [
  { id: "orbit", title: "Orbit AI", category: "AI & ML", founder: 0, description: "Your team's knowledge, finally connected. An AI workspace that turns scattered notes into answers and action.", problem: "Great ideas get lost between documents, meetings, and messages.", solution: "Orbit connects your team's knowledge in one searchable workspace, with clear answers linked to their original sources.", audience: "Small teams that want to spend less time searching and more time building." },
  { id: "verdant", title: "Verdant", category: "Climate", founder: 1, description: "Small habits. A lighter footprint. Make sustainable choices part of everyday life with a personal climate companion.", problem: "People want to make greener choices but rarely know where to start.", solution: "Verdant turns everyday activities into practical, achievable climate goals with easy progress tracking.", audience: "People and communities ready to build more sustainable habits." },
  { id: "pulse", title: "Pulse", category: "Health", founder: 2, description: "A little space for yourself. Build a calmer routine with guided check-ins, mindful breaks, and habits that stick.", problem: "Busy schedules make it easy to put personal wellbeing last.", solution: "Pulse brings short check-ins, simple routines, and reflective journaling together in a gentle daily companion.", audience: "Busy people looking for a more balanced daily routine." },
  { id: "penny", title: "Penny", category: "Fintech", founder: 1, description: "Make room for what matters. A refreshingly simple money dashboard for freelancers and independent creators.", problem: "Irregular income makes planning ahead feel unnecessarily complicated.", solution: "Penny organizes cash flow, upcoming expenses, and savings goals in a clear dashboard built around freelance life.", audience: "Freelancers and creators who want clarity about their money." },
  { id: "canvas", title: "CanvasFlow", category: "Productivity", founder: 0, description: "From the first spark to the finished thing. A visual planning space that helps creative teams find their flow.", problem: "Creative projects lose momentum when plans are scattered across too many tools.", solution: "CanvasFlow combines moodboards, project milestones, and focused task boards in one flexible visual space.", audience: "Independent studios and small creative teams." },
  { id: "openclass", title: "OpenClass", category: "Education", founder: 2, description: "Learn something. Build something. Short, practical lessons that turn your next big curiosity into a real project.", problem: "Watching long courses rarely turns into building something of your own.", solution: "OpenClass pairs bite-sized lessons with guided projects, so learners leave every session with something they made.", audience: "Curious people learning creative and technical skills by doing." },
];

export const demoStartups: StartupDetails[] = concepts.map((concept, index) => ({
  _id: `demo-${concept.id}`,
  _createdAt: `2026-11-${String(12 - index).padStart(2, "0")}T09:00:00.000Z`,
  title: concept.title,
  category: concept.category,
  description: concept.description,
  image: `/demo/${concept.id}.svg`,
  views: 0,
  author: founders[concept.founder],
  demo: true,
  pitch: `## The idea\n\n${concept.description}\n\n## The problem\n\n${concept.problem}\n\n## Our approach\n\n${concept.solution}\n\n## Who it's for\n\n${concept.audience}\n\n---\n\n*This is a fictional demo pitch created to showcase Pitchify. It does not represent a real business or product.*`,
}));

export function filterDemoStartups(search = "") {
  const term = search.trim().toLowerCase();
  return demoStartups.filter((post) => [post.title, post.description, post.category, post.author?.name].some((value) => value?.toLowerCase().includes(term)));
}

export const getDemoStartup = (id: string) => demoStartups.find((post) => post._id === id);
export const getDemoAuthor = (id: string) => founders.find((founder) => founder._id === id);
