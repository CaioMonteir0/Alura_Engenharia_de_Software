import { useState, type FormEvent } from 'react'
import { InputField } from '../atoms/InputField'
import { PrimaryButton } from '../atoms/PrimaryButton'
import { SocialLogin } from '../molecules/SocialLogin'

export type AuthField = {
  autoComplete?: string
  label: string
  name: string
  type?: 'email' | 'password' | 'text'
}

type AuthFormProps = {
  fields: AuthField[]
  onSubmit?: (values: Record<string, string>) => void
  submitLabel: string
}

export function AuthForm({ fields, onSubmit, submitLabel }: AuthFormProps) {
  const [rememberMe, setRememberMe] = useState(true)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    onSubmit?.(values)
  }

  return (
    <form className="mt-10" onSubmit={submit}>
      <div className="space-y-4">
        {fields.map((field) => (
          <InputField
            autoComplete={field.autoComplete}
            id={field.name}
            key={field.name}
            label={field.label}
            name={field.name}
            required
            type={field.type ?? 'text'}
          />
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between text-sm">
        <label className="flex cursor-pointer items-center gap-2 text-muted">
          <input
            checked={rememberMe}
            className="h-6 w-6 accent-brand"
            onChange={(event) => setRememberMe(event.target.checked)}
            type="checkbox"
          />
          Lembrar-me
        </label>
        <a className="text-[#e1e1e1] underline underline-offset-2 hover:text-brand" href="#recuperar-senha">
          Esqueci a senha
        </a>
      </div>

      <PrimaryButton className="mt-8" type="submit">
        {submitLabel} <span aria-hidden="true">→</span>
      </PrimaryButton>
      <SocialLogin />
    </form>
  )
}
