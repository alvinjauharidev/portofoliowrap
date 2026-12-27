export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  role: string[]
  techStack: string[]
  status: 'live' | 'prototype' | 'private-testing' | 'concept' | 'archived'
  featured: boolean
  year?: number
  coverImage?: string
  screenshots?: string[]
  demoUrl?: string
  repositoryUrl?: string
}

export type AIAgent = { id: string; name: string; description: string; useCases: string[] }
export type AIHarness = { id: string; name: string; category: string; description: string; capabilities: string[] }
export type AIModel = { id: string; name: string; provider: string; category?: string; useCases: string[]; rank?: number; rankingBasis?: string; period?: string }
export type SkillGroup = { category: string; items: Array<{ name: string; icon?: string; proficiency?: string }> }
export type ExperienceItem = { id: string; title: string; organization: string; description: string; startDate?: string; endDate?: string; category: 'experience' | 'achievement' | 'collaboration' | 'education' | 'content'; externalUrl?: string }
export type SocialLink = { label: string; url: string }

export const profile = {
  name: 'Alvin Jauhari',
  headline: 'Developer · Builder · Curious by default',
  bio: 'This portfolio is a snapshot of the ideas, projects, and experiments behind the work. The personal story and professional focus will be updated with owner-approved details.',
  portrait: '/assets/images/alvin.png',
  email: undefined as string | undefined,
  socialLinks: [] as SocialLink[],
}

// Empty arrays are intentional until the portfolio owner supplies verified information.
export const projects: Project[] = []
export const aiAgents: AIAgent[] = []
export const aiHarness: AIHarness[] = []
export const aiModels: AIModel[] = []
export const skillGroups: SkillGroup[] = []
export const experience: ExperienceItem[] = []

export const chapters = [
  { id: 'home', label: 'Opening' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'agents', label: 'AI agents' },
  { id: 'harness', label: 'AI harness' },
  { id: 'models', label: 'AI models' },
  { id: 'stack', label: 'Toolkit' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
