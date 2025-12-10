
// jest.config.js
module.exports = {

  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)'
  ],
    testEnvironment: 'node',
    collectCoverage: true,
  coverageDirectory: 'coverage',

  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
    '^@/(.*)$': '<rootDir>/src/$1',
  },

   setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],


};