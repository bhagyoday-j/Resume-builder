export interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  github: string
  summary: string
  position?: string
  title?: string
}

export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  location?: string
  description: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
  description?: string
  current?: boolean
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  link: string
  github: string
  startDate: string
  endDate: string
}

export interface SkillCategory {
  id: string
  name: string
  level: string
  category: string
  skills?: string[]
}

export interface Skill {
  id: string
  name: string
  level: 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner' | string
  category: string
}

export interface ResumeSection {
  id: string
  title: string
  type: string
  order: number
  visible: boolean
}

export interface ResumeData {
  personalInfo: PersonalInfo
  experience: Experience[]
  education: Education[]
  projects: Project[]
  skills: Skill[]
}

export interface ResumeTemplate {
  id: string
  name: string
  description: string
  thumbnail?: string
  preview?: string
  component?: any
}
