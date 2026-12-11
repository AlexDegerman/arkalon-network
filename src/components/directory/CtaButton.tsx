import { CTA_DISABLED } from '@/constants/status'
import { CtaLabel } from '@/types/registry'

type Props = {
  label: CtaLabel
  route: string
  onClick?: () => void
}

export function CtaButton({ label, route, onClick }: Props) {
  const disabled = CTA_DISABLED[label]

  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className="inline-flex items-center justify-center px-6 py-2 rounded text-[0.875rem] font-semibold tracking-wider cursor-not-allowed"
        style={{
          backgroundColor: 'var(--border-default)',
          color: 'var(--text-muted)'
        }}
      >
        {label}
      </span>
    )
  }

  return (
    <a
      href={route}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="inline-flex items-center justify-center whitespace-nowrap px-5 py-2 rounded text-[0.875rem] font-semibold tracking-wider transition-all duration-200"
      style={{
        background: 'linear-gradient(135deg, var(--accent-network), #818cf8)',
        color: '#ffffff',
        boxShadow: '0 0 12px rgba(99, 102, 241, 0.3)',
        fontFamily: "var(--font-jetbrains-mono), monospace"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.5)'
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 0 12px rgba(99, 102, 241, 0.3)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {label}
    </a>
  )
}
