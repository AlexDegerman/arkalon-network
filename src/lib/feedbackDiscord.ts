import 'server-only'
import { getBanUrl } from '@/lib/bans'
import {
  FEEDBACK_CATEGORY_COLORS,
  FEEDBACK_CATEGORY_LABELS,
  getFeedbackAppName
} from '@/constants/feedback'

interface FeedbackEmbedParams {
  appSlug: string
  category: string
  body: string
  nickname: string
  shortId: string
  location?: string
  coreId?: string
  number?: number
  followUp?: boolean
}

export function getFeedbackReplyUrl(number: number): string {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://network.rpsleague.fi'
  return `${siteUrl}/admin/feedback/${number}`
}

export function buildFeedbackEmbed({
  appSlug,
  category,
  body,
  nickname,
  shortId,
  location,
  coreId,
  number,
  followUp
}: FeedbackEmbedParams): Record<string, unknown> {
  const appName = getFeedbackAppName(appSlug)
  const catLabel = FEEDBACK_CATEGORY_LABELS[category] || '❔ Uncategorized'
  const baseTitle = appSlug === 'any' ? catLabel : `[${appName}] ${catLabel}`
  const prefix = number ? `#${number} ${followUp ? 'Follow-up ' : ''}` : ''
  const adminLinks = [
    ...(number ? [`[Reply](${getFeedbackReplyUrl(number)})`] : []),
    ...(coreId ? [`[Ban User](${getBanUrl(coreId, 'feedback')})`] : [])
  ]

  return {
    title: `${prefix}${baseTitle}`,
    color: FEEDBACK_CATEGORY_COLORS[category] || 0x95a5a6,
    description: body,
    fields: [
      {
        name: '👤 Player',
        value: `**${nickname}**\n\`${shortId}\``,
        inline: true
      },
      {
        name: '📱 App',
        value: appName,
        inline: true
      },
      ...(location
        ? [
            {
              name: '📍 Location',
              value: `\`${location}\``,
              inline: true
            }
          ]
        : []),
      ...(adminLinks.length > 0
        ? [
            {
              name: '🛡️ Admin',
              value: adminLinks.join(' | '),
              inline: true
            }
          ]
        : [])
    ],
    timestamp: new Date().toISOString()
  }
}
