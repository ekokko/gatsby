import React from 'react'
import { render } from '@testing-library/react'
import NotFoundPage from '../404'

describe('NotFoundPage', () => {
  it('renders the NOT FOUND heading', () => {
    const { getByRole } = render(<NotFoundPage />)
    expect(getByRole('heading', { level: 1 }).textContent).toBe('NOT FOUND')
  })

  it('renders the descriptive message', () => {
    const { getByText } = render(<NotFoundPage />)
    expect(
      getByText(/you just hit a route that doesn't exist/i)
    ).toBeInTheDocument()
  })
})
