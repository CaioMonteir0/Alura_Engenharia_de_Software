import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialLogin } from './SocialLogin'

describe('SocialLogin', () => {
  it('calls the selected social provider', async () => {
    const user = userEvent.setup()
    const onProviderClick = vi.fn()
    render(<SocialLogin onProviderClick={onProviderClick} />)

    await user.click(screen.getByRole('button', { name: 'Gmail' }))

    expect(onProviderClick).toHaveBeenCalledWith('gmail')
  })
})
