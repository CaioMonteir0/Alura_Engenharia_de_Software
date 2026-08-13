import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { InputField } from './InputField'

describe('InputField', () => {
  it('associates its label with the input', () => {
    render(<InputField id="email" label="Email ou usuário" name="email" />)

    expect(screen.getByLabelText('Email ou usuário')).toHaveAttribute('name', 'email')
  })
})
