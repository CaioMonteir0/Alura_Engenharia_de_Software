import type { InputHTMLAttributes } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function InputField({ id, label, className = '', ...props }: InputFieldProps) {
  return (
    <label className="block text-base text-[#e1e1e1]" htmlFor={id}>
      <span className="mb-2 block">{label}</span>
      <input
        id={id}
        className={`h-10 w-full rounded bg-[#999] px-4 text-sm text-[#171d1f] outline-none transition focus:ring-2 focus:ring-brand ${className}`}
        {...props}
      />
    </label>
  )
}
