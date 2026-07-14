import React from 'react'
import { render } from '@testing-library/react'
import IndexPage from '../index'

jest.mock('../../components/layout', () => ({ children }) => (
  <div data-testid="layout">{children}</div>
))

const data = {
  allDatoCmsWork: {
    edges: [
      {
        node: {
          id: '1',
          title: 'First Work',
          slug: 'first-work',
          excerpt: 'First excerpt',
          coverImage: { fluid: { src: 'first.jpg' } },
        },
      },
      {
        node: {
          id: '2',
          title: 'Second Work',
          slug: 'second-work',
          excerpt: 'Second excerpt',
          coverImage: { fluid: { src: 'second.jpg' } },
        },
      },
    ],
  },
}

describe('IndexPage', () => {
  it('renders a card for each work item', () => {
    const { container } = render(<IndexPage data={data} />)
    expect(container.querySelectorAll('.showcase__item')).toHaveLength(2)
  })

  it('renders the title and excerpt of each work', () => {
    const { getByText } = render(<IndexPage data={data} />)
    expect(getByText('First Work')).toBeInTheDocument()
    expect(getByText('First excerpt')).toBeInTheDocument()
    expect(getByText('Second Work')).toBeInTheDocument()
    expect(getByText('Second excerpt')).toBeInTheDocument()
  })

  it('links each card to its work detail page', () => {
    const { container } = render(<IndexPage data={data} />)
    const imageLink = container.querySelector('.card__image')
    expect(imageLink).toHaveAttribute('href', '/works/first-work')
  })

  it('renders inside the Layout wrapper', () => {
    const { getByTestId } = render(<IndexPage data={data} />)
    expect(getByTestId('layout')).toBeInTheDocument()
  })

  it('renders an empty showcase when there are no works', () => {
    const { container } = render(
      <IndexPage data={{ allDatoCmsWork: { edges: [] } }} />
    )
    expect(container.querySelectorAll('.showcase__item')).toHaveLength(0)
  })
})
