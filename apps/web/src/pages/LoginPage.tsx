import bannerUrl from '../assets/banner-login.png'
import { AuthForm, type AuthField } from '../components/organisms/AuthForm'
import { AuthTemplate } from '../components/templates/AuthTemplate'

const loginFields: AuthField[] = [
  { autoComplete: 'username', label: 'Email ou usuário', name: 'username' },
  { autoComplete: 'current-password', label: 'Senha', name: 'password', type: 'password' },
]

export function LoginPage() {
  return (
    <AuthTemplate banner={bannerUrl}>
      <h1 className="m-0 text-3xl font-bold">Login</h1>
      <p className="mt-7 text-xl">Boas-vindas! Faça seu login.</p>
      <AuthForm fields={loginFields} submitLabel="Login" />
      <p className="mt-7 text-center text-sm">Ainda não tem conta?</p>
      <a className="mt-3 flex items-center justify-center gap-2 text-lg text-brand hover:underline" href="#cadastro">
        Crie seu cadastro! <span aria-hidden="true">▣</span>
      </a>
    </AuthTemplate>
  )
}
