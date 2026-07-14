describe('gatsby-config', () => {
  const loadConfig = () => {
    jest.resetModules()
    return require('./gatsby-config')
  }

  it('exposes the expected site metadata title', () => {
    const config = loadConfig()
    expect(config.siteMetadata.title).toBe('Creative Portfolio')
  })

  it('registers the required plugins', () => {
    const config = loadConfig()
    const pluginNames = config.plugins.map(plugin =>
      typeof plugin === 'string' ? plugin : plugin.resolve
    )
    expect(pluginNames).toEqual(
      expect.arrayContaining([
        'gatsby-plugin-react-helmet',
        'gatsby-plugin-sass',
        'gatsby-transformer-remark',
        'gatsby-source-datocms',
      ])
    )
  })

  it('passes the DatoCMS api token from the environment', () => {
    process.env.DATO_API_TOKEN = 'token-from-env'
    const config = loadConfig()
    const datoCms = config.plugins.find(
      plugin => typeof plugin === 'object' && plugin.resolve === 'gatsby-source-datocms'
    )
    expect(datoCms.options.apiToken).toBe('token-from-env')
  })
})
