import React from 'react'
import { render } from '@testing-library/react'
import Work from '../work'

jest.mock('../../components/layout', () => ({ children }) => (
  <div data-testid="layout">{children}</div>
))

const data = {
  datoCmsWork: {
    seoMetaTags: [],
    title: 'Project Title',
    excerpt: 'Project excerpt',
    gallery: [
      { fluid: { src: 'a.jpg' } },
      { fluid: { src: 'b.jpg' } },
      { fluid: { src: 'c.jpg' } },
    ],
    descriptionNode: {
      childMarkdownRemark: { html: '<p>Project description</p>' },
    },
    coverImage: { url: 'cover.jpg', fluid: { src: 'cover.jpg' } },
  },
}

describe('Work template', () => {
  it('renders the work title and excerpt', () => {
    const { getByText } = render(<Work data={data} />)
    expect(getByText('Project Title')).toBeInTheDocument()
    expect(getByText('Project excerpt')).toBeInTheDocument()
  })

  it('renders a slider image for each gallery item', () => {
    const { getByTestId } = render(<Work data={data} />)
    const slider = getByTestId('slider')
    expect(slider.querySelectorAll('img')).toHaveLength(3)
  })

  it('uses the gallery src as the image source', () => {
    const { getByTestId } = render(<Work data={data} />)
    const images = getByTestId('slider').querySelectorAll('img')
    expect(images[0]).toHaveAttribute('src', 'a.jpg')
    expect(images[0]).toHaveAttribute('alt', 'Project Title')
  })

  it('renders the description HTML from the markdown node', () => {
    const { container } = render(<Work data={data} />)
    expect(container.querySelector('.sheet__body').innerHTML).toContain(
      'Project description'
    )
  })

  it('renders inside the Layout wrapper', () => {
    const { getByTestId } = render(<Work data={data} />)
    expect(getByTestId('layout')).toBeInTheDocument()
  })
})
