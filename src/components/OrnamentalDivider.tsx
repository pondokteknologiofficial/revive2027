import { BloomingFlowerDivider } from './BloomingBotanicals'

interface OrnamentalDividerProps {
  className?: string
  variant?: 'dots' | 'center-ring'
}

export function OrnamentalDivider({
  className = 'py-6',
  variant = 'dots',
}: OrnamentalDividerProps) {
  if (variant === 'center-ring') {
    return <BloomingFlowerDivider className={className} />
  }

  return <BloomingFlowerDivider className={className} />
}
