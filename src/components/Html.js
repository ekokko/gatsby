import React from 'react'

const Html = ({ html, ...props }) => (
  <div {...props} dangerouslySetInnerHTML={{ __html: html }} />
)

export default Html
