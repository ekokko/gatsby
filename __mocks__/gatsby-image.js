const React = require('react')

module.exports = jest
  .fn()
  .mockImplementation(({ fixed, fluid, ...rest }) =>
    React.createElement('img', rest)
  )
