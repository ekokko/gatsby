const path = require(`path`)
const { createFilePath } = require(`gatsby-source-filesystem`)

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    {
      allDatoCmsWork {
        edges {
          node {
            slug
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading works from DatoCMS`,
      result.errors
    )
    return
  }

  result.data.allDatoCmsWork.edges.forEach(({ node: work }) => {
    createPage({
      path: `works/${work.slug}`,
      component: path.resolve(`./src/templates/work.js`),
      context: {
        slug: work.slug,
      },
    })
  })
}
