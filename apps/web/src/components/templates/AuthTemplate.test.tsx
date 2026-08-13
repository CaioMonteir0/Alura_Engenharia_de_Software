import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('shows the supplied banner and form content', () => {
    render(<AuthTemplate banner="/banner.png"><p>Formulário</p></AuthTemplate>)

    expect(screen.getAllByRole('img', { name: 'Pessoa usando o Code Connect' })).not.toHaveLength(0)
    expect(screen.getByText('Formulário')).toBeInTheDocument()
  })
})
