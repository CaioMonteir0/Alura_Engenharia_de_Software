import type { ReactNode } from 'react'

type AuthTemplateProps = {
  banner: string
  children: ReactNode
}

export function AuthTemplate({ banner, children }: AuthTemplateProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4 py-14 text-[#e1e1e1]">
      <div aria-hidden="true" className="absolute -left-10 -top-6 text-[28rem] font-light leading-none text-[#06181d]">⌘</div>
      <div aria-hidden="true" className="absolute -bottom-32 -right-12 text-[28rem] font-light leading-none text-[#06181d]">⌘</div>
      <section className="relative z-10 grid w-full max-w-[62rem] overflow-hidden rounded-[2rem] bg-surface p-10 shadow-2xl md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:p-16">
        <div className="relative hidden min-h-[39rem] overflow-hidden md:block">
          <img alt="Pessoa usando o Code Connect" className="h-full w-full object-cover" src={banner} />
        </div>
        <div className="mx-auto w-full max-w-[20rem] self-center">
          <div className="mb-10 md:hidden">
            <img alt="Pessoa usando o Code Connect" className="h-72 w-full object-cover" src={banner} />
          </div>
          {children}
        </div>
      </section>
    </main>
  )
}
