import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import { StaticQuery } from 'gatsby'
import Layout from '../layout'

const data = {
  datoCmsSite: {
    globalSeo: { siteName: 'My Portfolio' },
    faviconMetaTags: [],
  },
  datoCmsHome: {
    seoMetaTags: [],
    introTextNode: {
      childMarkdownRemark: { html: '<p>Welcome intro</p>' },
    },
    copyright: '© 2020 Me',
  },
  allDatoCmsSocialProfile: {
    edges: [
      { node: { profileType: 'TWITTER', url: 'https://twitter.com/me' } },
      { node: { profileType: 'GITHUB', url: 'https://github.com/me' } },
    ],
  },
}

beforeEach(() => {
  StaticQuery.mockImplementation(({ render }) => render(data))
})

afterEach(() => {
  StaticQuery.mockReset()
})

describe('Layout (TemplateWrapper)', () => {
  it('renders the site name in the sidebar and mobile header', () => {
    const { getAllByText } = render(
      <Layout>
        <span>content</span>
      </Layout>
    )
    expect(getAllByText('My Portfolio')).toHaveLength(2)
  })

  it('renders the intro HTML, copyright and nav links', () => {
    const { getByText, container } = render(
      <Layout>
        <span>content</span>
      </Layout>
    )
    expect(container.querySelector('.sidebar__intro').innerHTML).toContain(
      'Welcome intro'
    )
    expect(getByText('© 2020 Me')).toBeInTheDocument()
    expect(getByText('Home')).toBeInTheDocument()
    expect(getByText('About')).toBeInTheDocument()
  })

  it('renders a social link per social profile with a type-specific class', () => {
    const { container } = render(
      <Layout>
        <span>content</span>
      </Layout>
    )
    const links = container.querySelectorAll('.sidebar__social a')
    expect(links).toHaveLength(2)
    expect(container.querySelector('.social--twitter')).toBeInTheDocument()
    expect(container.querySelector('.social--github')).toBeInTheDocument()
  })

  it('renders its children', () => {
    const { getByText } = render(
      <Layout>
        <span>hello children</span>
      </Layout>
    )
    expect(getByText('hello children')).toBeInTheDocument()
  })

  it('toggles the is-open class when the mobile menu button is clicked', () => {
    const { container } = render(
      <Layout>
        <span>content</span>
      </Layout>
    )
    const wrapper = container.querySelector('.container')
    const button = container.querySelector('.mobile-header__menu button')

    expect(wrapper).not.toHaveClass('is-open')
    fireEvent.click(button)
    expect(wrapper).toHaveClass('is-open')
    fireEvent.click(button)
    expect(wrapper).not.toHaveClass('is-open')
  })
})
