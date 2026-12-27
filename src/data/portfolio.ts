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
export type WrappedTier = 'SIGNATURE' | 'IN ROTATION' | 'ON DECK'
export type WrappedPick = { id: string; name: string; tier: WrappedTier; order: number; note?: string }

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
export const aiAgents: AIAgent[] = [
  { id: 'opencode', name: 'OpenCode', description: 'AI coding agent', useCases: [] },
  { id: 'antigravity', name: 'Antigravity', description: 'AI development environment', useCases: [] },
  { id: 'freebuff', name: 'Freebuff', description: 'AI agent', useCases: [] },
]
export const aiHarness: AIHarness[] = [
  { id: 'orca', name: 'Orca', category: 'AI harness', description: 'Harness entry supplied by the portfolio owner.', capabilities: [] },
]
export const aiModels: AIModel[] = [
  { id: 'deepseek-v4-1-flash', name: 'DeepSeek V4.1 Flash', provider: 'DeepSeek', useCases: [] },
  { id: 'gpt-6-sol', name: 'GPT-6-Sol', provider: 'OpenAI', useCases: [] },
  { id: 'big-pickle', name: 'Big Pickle', provider: 'TBD', useCases: [] },
]
export const mcpTools: WrappedPick[] = [
  { id: 'figcraft', name: 'Figcraft', tier: 'SIGNATURE', order: 1 },
  { id: 'rea', name: 'Rea', tier: 'IN ROTATION', order: 2 },
]
export const agentTiers: WrappedPick[] = [
  { id: 'opencode', name: 'OpenCode', tier: 'SIGNATURE', order: 1 },
  { id: 'antigravity', name: 'Antigravity', tier: 'IN ROTATION', order: 2 },
  { id: 'freebuff', name: 'Freebuff', tier: 'ON DECK', order: 3 },
]
export const modelTiers: WrappedPick[] = [
  { id: 'deepseek-v4-1-flash', name: 'DeepSeek V4.1 Flash', tier: 'SIGNATURE', order: 1 },
  { id: 'gpt-6-sol', name: 'GPT-6-Sol', tier: 'IN ROTATION', order: 2 },
  { id: 'big-pickle', name: 'Big Pickle', tier: 'ON DECK', order: 3 },
]
export const harnessTiers: WrappedPick[] = [
  { id: 'orca', name: 'Orca', tier: 'SIGNATURE', order: 1 },
]
export const skillGroups: SkillGroup[] = []
export const experience: ExperienceItem[] = []

export const chapters = [
  { id: 'home', label: 'Opening' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'agents', label: 'AI agents' },
  { id: 'harness', label: 'AI harness' },
  { id: 'models', label: 'AI models' },
  { id: 'mcp', label: 'MCP tools' },
  { id: 'stack', label: 'Toolkit' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]
