import type { ButtonHTMLAttributes, ReactNode } from 'react'

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
}

export function PrimaryButton({ children, className = '', ...props }: PrimaryButtonProps) {
  return (
    <button
      className={`flex h-[3.25rem] w-full items-center justify-center gap-3 rounded-lg bg-brand font-bold text-[#001114] transition hover:bg-[#a0ffa5] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
