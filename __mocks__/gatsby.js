const React = require('react')

module.exports = {
  graphql: jest.fn(),
  Link: jest
    .fn()
    .mockImplementation(({ to, activeClassName, activeStyle, ...rest }) =>
      React.createElement('a', { href: to, ...rest })
    ),
  StaticQuery: jest.fn(),
  useStaticQuery: jest.fn(),
}
