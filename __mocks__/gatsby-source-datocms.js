const React = require('react')

module.exports = {
  HelmetDatoCms: jest
    .fn()
    .mockImplementation(({ children }) =>
      React.createElement('div', { 'data-testid': 'helmet-dato-cms' }, children)
    ),
}
