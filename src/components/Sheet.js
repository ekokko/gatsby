import React from 'react'
import { HelmetDatoCms } from 'gatsby-source-datocms'
import Layout from './layout'

const Sheet = ({ seo, title, lead, children }) => (
  <Layout>
    <article className="sheet">
      <HelmetDatoCms seo={seo} />
      <div className="sheet__inner">
        <h1 className="sheet__title">{title}</h1>
        <p className="sheet__lead">{lead}</p>
        {children}
      </div>
    </article>
  </Layout>
)

export default Sheet
