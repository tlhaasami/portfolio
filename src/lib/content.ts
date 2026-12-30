import data from "@/data/portfolioData.json";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  details: string;
  image: string;
  liveLink: string;
  techStack: string[];
  /** The full demo, with sound. */
  video?: string;
  figures?: { value: string; label: string }[];
  story?: { title: string; text: string }[];
  points?: string[];
  note?: string;
  /** When the demo was published. */
  videoDate?: string;
  visible?: boolean;
}

export interface Job {
  company: string;
  role: string;
  duration: string;
  logo: string;
  description: string;
  linkedin: string;
  website: string;
  group?: string;
}

const jobs = data.experiences as Job[];

export const content = data;
export const projects = (data.featuredProjects as Project[]).filter((p) => p.visible !== false);
export const caseStudies = projects.filter((p) => p.story);
export const otherProjects = projects.filter((p) => !p.story);
export const mainJobs = jobs.filter((j) => !j.group);
export const teachingJobs = jobs.filter((j) => j.group === "teaching");
export const automationJobs = jobs.filter((j) => j.group === "automation");
export const currentJob = mainJobs.find((j) => j.duration.endsWith("Present"));
export const services = data.services;
export const wins = data.achievements.filter((a) => a.visible && a.won);
export const socials = data.socials.filter((s) => s.visible);
export const jobLink = (job: Job) => job.website || job.linkedin;
export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Websites", href: "#more-work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
];
