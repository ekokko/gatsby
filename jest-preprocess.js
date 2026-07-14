const babelOptions = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'classic' }],
  ],
}

module.exports = require('babel-jest').default.createTransformer(babelOptions)
