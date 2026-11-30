import type { ChallengeKind } from '../../lib/aidbs-challenges'

export type CaseMedia = {
  src: string
  backgroundSrc?: string
  darkSrc?: string
  reducedMotionSrc?: string
  alt: string
  width?: number
  height?: number
  cropBottom?: number
  kind?: 'image' | 'video'
  poster?: string
  caption?: string
  layout?: 'wide-diagram'
  interactive?: ChallengeKind
}
export type CaseHighlight = {
  id: string
  title: string
  hideTitle?: boolean
  outlineLabel?: string
  credit?: string
  paragraphs: string[]
  media?: CaseMedia[]
  mediaPlaceholder?: string
  diagram?: 'design-delivery' | 'cloudai-harness'
  links?: ProjectCase['links']
  columns?: boolean
  comparisonNotes?: { title: string; copy: string }[]
  note?: string
  finding?: {
    id: string
    percentage: number
    label: string
    detail: string
    remainder: { label: string; detail: string }
    exchanges: { id: string; label: string; request: string; reply: string }[]
  }
  subsections?: CaseHighlight[]
}
export type CaseOutlineItem = { id: string; label: string; english?: string; children?: CaseOutlineItem[] }
export type CaseCredit = { label: string; names: readonly string[] }
export type CasePublication = {
  title: string
  authors: readonly { name: string; marker?: string }[]
  affiliation?: string
  venue: string
  notes?: readonly string[]
  href: string
  doi: string
}
export type CaseChapter = {
  id: string
  label: string
  english: string
  numbered?: boolean
  layout?: 'columns'
  paragraphConnector?: boolean
  paragraphs?: string[]
  media?: CaseMedia[]
  items?: CaseHighlight[]
  note?: string
}
export type ProjectCase = {
  slug: string
  title: string
  role?: string
  state: 'draft' | 'empty' | 'custom'
  source?: string
  hero?: CaseMedia | null
  publication?: CasePublication
  overview?: string[]
  reflection?: string
  teamMembers?: string[]
  credits?: CaseCredit[]
  chapters?: CaseChapter[]
  chaptersBeforeHighlights?: boolean
  preview?: { label: string; english: string; items: { id: string; title: string; media: CaseMedia }[] }
  strategy?: { label: string; english: string; summary: string; items: { title: string; copy: string }[] }
  highlights?: { label: string; english: string; items: CaseHighlight[] }
  results?: { numbered?: boolean; label?: string; english?: string; summary?: string; content?: ({ kind: 'paragraph'; text: string } | { kind: 'code'; code: string; label: string })[]; awards?: { title: string; year: string }[]; items?: { title: string; outlineLabel?: string; copy: string; media?: CaseMedia }[]; table?: { headers: string[]; rows: string[][]; caption: string } }
  links?: { label: string; href: string }[]
  linksPosition?: 'overview' | 'end'
}
