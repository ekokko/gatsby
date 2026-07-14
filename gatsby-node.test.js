const path = require('path')
const { createPages } = require('./gatsby-node')

describe('gatsby-node createPages', () => {
  const buildResult = slugs => ({
    data: {
      allDatoCmsWork: {
        edges: slugs.map(slug => ({ node: { slug } })),
      },
    },
  })

  it('creates a page for every work node returned by the query', async () => {
    const createPage = jest.fn()
    const graphql = jest.fn().mockResolvedValue(buildResult(['alpha', 'beta']))

    await createPages({ graphql, actions: { createPage } })

    expect(graphql).toHaveBeenCalledTimes(1)
    expect(createPage).toHaveBeenCalledTimes(2)
  })

  it('builds the expected path, component and context for a work node', async () => {
    const createPage = jest.fn()
    const graphql = jest.fn().mockResolvedValue(buildResult(['my-project']))

    await createPages({ graphql, actions: { createPage } })

    expect(createPage).toHaveBeenCalledWith({
      path: 'works/my-project',
      component: path.resolve('./src/templates/work.js'),
      context: { slug: 'my-project' },
    })
  })

  it('resolves without creating pages when there are no work nodes', async () => {
    const createPage = jest.fn()
    const graphql = jest.fn().mockResolvedValue(buildResult([]))

    await expect(
      createPages({ graphql, actions: { createPage } })
    ).resolves.toBeUndefined()
    expect(createPage).not.toHaveBeenCalled()
  })

  it('queries the slug of each work item', async () => {
    const createPage = jest.fn()
    const graphql = jest.fn().mockResolvedValue(buildResult([]))

    await createPages({ graphql, actions: { createPage } })

    expect(graphql.mock.calls[0][0]).toContain('allDatoCmsWork')
    expect(graphql.mock.calls[0][0]).toContain('slug')
  })
})
