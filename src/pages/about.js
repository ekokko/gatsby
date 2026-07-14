import React from 'react'
import { graphql } from 'gatsby'
import Img from 'gatsby-image'
import Sheet from '../components/Sheet'
import Html from '../components/Html'

const About = ({ data: { about } }) => (
  <Sheet seo={about.seoMetaTags} title={about.title} lead={about.subtitle}>
    <div className="sheet__gallery">
      <Img fluid={about.photo.fluid} />
    </div>
    <Html
      className="sheet__body"
      html={about.bioNode.childMarkdownRemark.html}
    />
  </Sheet>
)

export default About

export const query = graphql`
  query AboutQuery {
    about: datoCmsAboutPage {
      seoMetaTags {
        ...GatsbyDatoCmsSeoMetaTags
      }
      title
      subtitle
      photo {
        fluid(maxWidth: 600, imgixParams: { fm: "jpg", auto: "compress" }) {
          ...GatsbyDatoCmsSizes
        }
      }
      bioNode {
        childMarkdownRemark {
          html
        }
      }
    }
  }
`
