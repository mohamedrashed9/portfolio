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

/** A square portrait of the portfolio owner, served from `public/`. */
export interface ProfilePhoto {
  src: string;
  width: number;
  height: number;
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
  photo: ProfilePhoto;
  cvUrl: string;
  skills: SkillGroup[];
  experience: TimelineEntry[];
  education: TimelineEntry[];
  languages: string[];
}
