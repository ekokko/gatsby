import React from 'react'
import { render } from '@testing-library/react'
import About from '../about'

jest.mock('../../components/layout', () => ({ children }) => (
  <div data-testid="layout">{children}</div>
))

const about = {
  seoMetaTags: [],
  title: 'About Me',
  subtitle: 'A short tagline',
  photo: { fluid: { src: 'photo.jpg' } },
  bioNode: {
    childMarkdownRemark: { html: '<p>My biography</p>' },
  },
}

describe('About page', () => {
  it('renders the title and subtitle from the query data', () => {
    const { getByText } = render(<About data={{ about }} />)
    expect(getByText('About Me')).toBeInTheDocument()
    expect(getByText('A short tagline')).toBeInTheDocument()
  })

  it('renders the bio HTML from the markdown node', () => {
    const { container } = render(<About data={{ about }} />)
    expect(container.querySelector('.sheet__body').innerHTML).toContain(
      'My biography'
    )
  })

  it('renders inside the Layout wrapper', () => {
    const { getByTestId } = render(<About data={{ about }} />)
    expect(getByTestId('layout')).toBeInTheDocument()
  })

  it('renders the photo gallery image', () => {
    const { container } = render(<About data={{ about }} />)
    expect(container.querySelector('.sheet__gallery img')).toBeInTheDocument()
  })
})
