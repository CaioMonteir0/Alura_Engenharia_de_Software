import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PrimaryButton } from './PrimaryButton'

describe('PrimaryButton', () => {
  it('renders its action label', () => {
    render(<PrimaryButton type="submit">Entrar</PrimaryButton>)

    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled()
  })
})
