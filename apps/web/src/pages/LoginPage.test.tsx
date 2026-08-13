import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LoginPage } from './LoginPage'

describe('LoginPage', () => {
  it('renders the login fields and account creation link', () => {
    render(<LoginPage />)

    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeRequired()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toHaveAttribute('href', '#cadastro')
  })
})
