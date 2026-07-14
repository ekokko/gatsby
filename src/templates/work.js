import React from 'react'
import Slider from 'react-slick'
import Img from 'gatsby-image'
import { graphql } from 'gatsby'
import Sheet from '../components/Sheet'
import Html from '../components/Html'

export default ({ data }) => (
  <Sheet
    seo={data.datoCmsWork.seoMetaTags}
    title={data.datoCmsWork.title}
    lead={data.datoCmsWork.excerpt}
  >
    <div className="sheet__slider">
      <Slider infinite={true} slidesToShow={2} arrows>
        {data.datoCmsWork.gallery.map(({ fluid }) => (
          <img alt={data.datoCmsWork.title} key={fluid.src} src={fluid.src} />
        ))}
      </Slider>
    </div>
    <Html
      className="sheet__body"
      html={data.datoCmsWork.descriptionNode.childMarkdownRemark.html}
    />
    <div className="sheet__gallery">
      <Img fluid={data.datoCmsWork.coverImage.fluid} />
    </div>
  </Sheet>
)

export const query = graphql`
  query WorkQuery($slug: String!) {
    datoCmsWork(slug: { eq: $slug }) {
      seoMetaTags {
        ...GatsbyDatoCmsSeoMetaTags
      }
      title
      excerpt
      gallery {
        fluid(maxWidth: 200, imgixParams: { fm: "jpg", auto: "compress" }) {
          src
        }
      }
      descriptionNode {
        childMarkdownRemark {
          html
        }
      }
      coverImage {
        url
        fluid(maxWidth: 600, imgixParams: { fm: "jpg", auto: "compress" }) {
          ...GatsbyDatoCmsSizes
        }
      }
    }
  }
`
