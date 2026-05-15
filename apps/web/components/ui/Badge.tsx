'use client'

import { cn } from '@/lib/utils'
import type { BadgeKind } from '@/types'

type BadgeConfig = {
  dot: string
  text: string
  bg: string
  border: string
}

const BADGE_MAP: Record<BadgeKind, BadgeConfig> = {
  CRITICAL: {
    dot: 'bg-[#FF4D6D]',
    text: 'text-[#FF4D6D]',
    bg: 'bg-[rgba(255,77,109,0.1)]',
    border: 'border-[rgba(255,77,109,0.3)]',
  },
  HIGH: {
    dot: 'bg-[#FF8A3D]',
    text: 'text-[#FF8A3D]',
    bg: 'bg-[rgba(255,138,61,0.1)]',
    border: 'border-[rgba(255,138,61,0.3)]',
  },
  MEDIUM: {
    dot: 'bg-[#F5C451]',
    text: 'text-[#F5C451]',
    bg: 'bg-[rgba(245,196,81,0.1)]',
    border: 'border-[rgba(245,196,81,0.3)]',
  },
  LOW: {
    dot: 'bg-[#5CB8FF]',
    text: 'text-[#5CB8FF]',
    bg: 'bg-[rgba(92,184,255,0.1)]',
    border: 'border-[rgba(92,184,255,0.3)]',
  },
  SUCCESS: {
    dot: 'bg-[#4ADE80]',
    text: 'text-[#4ADE80]',
    bg: 'bg-[rgba(74,222,128,0.1)]',
    border: 'border-[rgba(74,222,128,0.3)]',
  },
  FAILED: {
    dot: 'bg-[#FF4D6D]',
    text: 'text-[#FF4D6D]',
    bg: 'bg-[rgba(255,77,109,0.1)]',
    border: 'border-[rgba(255,77,109,0.3)]',
  },
  WARNING: {
    dot: 'bg-[#F5C451]',
    text: 'text-[#F5C451]',
    bg: 'bg-[rgba(245,196,81,0.1)]',
    border: 'border-[rgba(245,196,81,0.3)]',
  },
  RUNNING: {
    dot: 'bg-[#5CB8FF]',
    text: 'text-[#5CB8FF]',
    bg: 'bg-[rgba(92,184,255,0.1)]',
    border: 'border-[rgba(92,184,255,0.3)]',
  },
  PENDING: {
    dot: 'bg-[#A0A4AE]',
    text: 'text-[#A0A4AE]',
    bg: 'bg-[rgba(160,164,174,0.1)]',
    border: 'border-[rgba(160,164,174,0.3)]',
  },
  OPEN: {
    dot: 'bg-[#FF4D6D]',
    text: 'text-[#FF4D6D]',
    bg: 'bg-[rgba(255,77,109,0.1)]',
    border: 'border-[rgba(255,77,109,0.3)]',
  },
  PATCHED: {
    dot: 'bg-[#4ADE80]',
    text: 'text-[#4ADE80]',
    bg: 'bg-[rgba(74,222,128,0.1)]',
    border: 'border-[rgba(74,222,128,0.3)]',
  },
  MERGED: {
    dot: 'bg-[#6BE5C6]',
    text: 'text-[#6BE5C6]',
    bg: 'bg-[rgba(107,229,198,0.1)]',
    border: 'border-[rgba(107,229,198,0.3)]',
  },
}

interface BadgeProps {
  kind: BadgeKind
  pulse?: boolean
  className?: string
}

export function Badge({ kind, pulse, className }: BadgeProps) {
  const config = BADGE_MAP[kind] ?? BADGE_MAP.PENDING

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] border',
        'font-mono text-[10px] uppercase tracking-wide font-medium',
        config.bg,
        config.border,
        config.text,
        className
      )}
    >
      <span
        className={cn(
          'w-[5px] h-[5px] rounded-full shrink-0',
          config.dot,
          pulse || kind === 'RUNNING' ? 'pulse-dot' : ''
        )}
      />
      {kind}
    </span>
  )
}
