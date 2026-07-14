const React = require('react')

module.exports = jest
  .fn()
  .mockImplementation(({ children, ...rest }) =>
    React.createElement('div', { 'data-testid': 'masonry', ...rest }, children)
  )
