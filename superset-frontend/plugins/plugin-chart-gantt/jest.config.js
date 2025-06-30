module.exports = {
  "transformIgnorePatterns": [
    "node_modules/(?!(@superset-ui|d3-|nanoid|pretty-ms|parse-ms)/)"
  ],
  moduleFileExtensions: ['mock.js', 'ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '\\.(gif|ttf|eot|png|jpg)$': '<rootDir>/test/__mocks__/mockExportString.js',
  },
  testEnvironment: 'jsdom',
};
