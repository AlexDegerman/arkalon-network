export type AppStatus =
  | 'online'
  | 'development'
  | 'coming_soon'
  | 'maintenance'
  | 'private'
  | 'package'

export type CtaLabel = 'PLAY HERE' | 'OPEN APP' | 'COMING SOON' | 'VIEW STATS'

export type InterestVote = 'hyped' | 'not_interested'

export interface ArkalonApp {
  slug: string
  name: string
  shortDescription: string
  extendedDescription?: string
  status: AppStatus
  categories: string[]
  previewMediaUrl?: string
  fullVideoUrl?: string
  screenshotUrl?: string
  logoUrl?: string
  previewOrientation?: 'landscape' | 'portrait'
  route: string
  ctaLabel: CtaLabel
  public: boolean
  badge?: {
    type: 'new' | 'updated' | null
    id: string
  }
}

// Fields GamePreview reads, so non-registry entries can render previews
export type AppPreviewSource = Pick<
  ArkalonApp,
  'name' | 'previewMediaUrl' | 'screenshotUrl' | 'previewOrientation' | 'status'
>

export interface ShowcaseApp extends AppPreviewSource {
  slug: string
  titleClass: string
  category: string
  techDescription: string
  stack: string[]
  repoUrl: string
  logoUrl?: string
  fullVideoUrl?: string
  liveUrl?: string
  // Full-row card on desktop
  wide?: boolean
}
