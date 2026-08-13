import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { AuthForm } from './AuthForm'

describe('AuthForm', () => {
  it('submits the configured field values', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<AuthForm fields={[{ label: 'Email', name: 'email' }]} onSubmit={onSubmit} submitLabel="Entrar" />)

    await user.type(screen.getByLabelText('Email'), 'ana@example.com')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    expect(onSubmit).toHaveBeenCalledWith({ email: 'ana@example.com' })
  })
})
