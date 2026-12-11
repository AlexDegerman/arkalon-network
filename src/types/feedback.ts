export type FeedbackStatus = 'received' | 'replied' | 'closed'

export type FeedbackAuthor = 'player' | 'dev'

export interface FeedbackThreadSummary {
  number: number
  appSlug: string
  category: string
  status: FeedbackStatus
  preview: string
  updatedAt: string
  unread: boolean
}

export interface FeedbackMessage {
  id: string
  author: FeedbackAuthor
  body: string
  createdAt: string
}

export interface FeedbackThread {
  number: number
  appSlug: string
  category: string
  status: FeedbackStatus
  hasScreenshot: boolean
  nickname: string
  shortId: string
  createdAt: string
  messages: FeedbackMessage[]
}

export type FeedbackActionResult =
  | { success: true }
  | { success: false; error: string }
