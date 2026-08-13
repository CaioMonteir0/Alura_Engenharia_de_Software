import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BrandLogo } from './BrandLogo'

describe('BrandLogo', () => {
  it('renders the accessible Code Connect logo', () => {
    render(<BrandLogo />)

    expect(screen.getByRole('img', { name: 'Code Connect' })).toBeInTheDocument()
  })
})
