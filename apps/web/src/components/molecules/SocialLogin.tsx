type SocialLoginProps = {
  onProviderClick?: (provider: 'github' | 'gmail') => void
}

const providers = [
  { id: 'github' as const, label: 'Github' },
  { id: 'gmail' as const, label: 'Gmail' },
]

function ProviderIcon({ provider }: { provider: 'github' | 'gmail' }) {
  if (provider === 'github') {
    return (
      <svg aria-hidden="true" className="h-8 w-8 fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.88c.85 0 1.7.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.95-2.35 4.82-4.58 5.08.36.32.68.93.68 1.88 0 1.36-.01 2.45-.01 2.79 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 24 24">
      <path d="M21.35 12.24c0-.71-.06-1.2-.2-1.71H12v3.42h5.37c-.11.85-.72 2.13-2.08 2.99l-.02.11 3.02 2.39.21.02c1.94-1.83 2.85-4.52 2.85-7.21Z" fill="#4285F4" />
      <path d="M12 21.82c2.63 0 4.83-.89 6.44-2.42l-3.21-2.52c-.86.62-2.02 1.06-3.23 1.06a5.84 5.84 0 0 1-5.53-4.05l-.1.01-3.14 2.49-.03.1A9.94 9.94 0 0 0 12 21.82Z" fill="#34A853" />
      <path d="M6.47 13.89A6.14 6.14 0 0 1 6.16 12c0-.66.12-1.3.3-1.89v-.12L3.3 7.46l-.1.05A10.08 10.08 0 0 0 2.1 12c0 1.62.38 3.15 1.1 4.49l3.27-2.6Z" fill="#FBBC05" />
      <path d="M12 6.06c1.53 0 2.56.67 3.15 1.23l2.3-2.3C16.82 4.38 14.63 2.18 12 2.18A9.94 9.94 0 0 0 3.2 7.51l3.26 2.6A5.84 5.84 0 0 1 12 6.06Z" fill="#EA4335" />
    </svg>
  )
}

export function SocialLogin({ onProviderClick }: SocialLoginProps) {
  return (
    <section aria-label="Entrar com outras contas" className="mt-9">
      <div className="flex items-center gap-4 text-sm text-[#e1e1e1] before:h-px before:flex-1 before:bg-[#999] after:h-px after:flex-1 after:bg-[#999]">
        ou entre com outras contas
      </div>
      <div className="mt-3 flex justify-center gap-7">
        {providers.map((provider) => (
          <button
            className="flex flex-col items-center gap-1 text-xs text-[#e1e1e1] outline-none transition hover:text-brand focus:ring-2 focus:ring-brand"
            key={provider.id}
            type="button"
            onClick={() => onProviderClick?.(provider.id)}
          >
            <ProviderIcon provider={provider.id} />
            {provider.label}
          </button>
        ))}
      </div>
    </section>
  )
}
