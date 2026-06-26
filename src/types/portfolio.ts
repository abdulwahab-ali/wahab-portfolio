export interface Social {
  github: string
  linkedin: string
  email: string
}

export interface Profile {
  name: string
  shortName: string
  tagline: string
  role: string
  specialization: string
  location: string
  bio: string
  social: Social
}

export interface SkillCategory {
  name: string
  items: string[]
}

export interface Skills {
  categories: SkillCategory[]
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  stack: string[]
  role: string
  year: string
  link: string
  highlight: boolean
  emoji: string
}

export interface Service {
  number: string
  title: string
  description: string
  items: string[]
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  avatarColor: string
  emoji: string
}

export interface PortfolioData {
  profile: Profile
  skills: Skills
  projects: Project[]
  services: Service[]
  testimonials: Testimonial[]
}
