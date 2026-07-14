const React = require('react')

module.exports = jest
  .fn()
  .mockImplementation(({ children, infinite, slidesToShow, arrows, ...rest }) =>
    React.createElement('div', { 'data-testid': 'slider', ...rest }, children)
  )
