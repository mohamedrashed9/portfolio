export interface SkillGroup {
  label: string;
  items: string[];
}

export interface TimelineEntry {
  title: string;
  place: string;
  period: string;
  details: string[];
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  intro: string;
  location: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  skills: SkillGroup[];
  experience: TimelineEntry[];
  education: TimelineEntry[];
  languages: string[];
}
