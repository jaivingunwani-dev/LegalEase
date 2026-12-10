module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest"
  },

  setupFilesAfterEnv: [
    "<rootDir>/jest.setup.cjs"
  ],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|gif|webp|svg|ico)$":
      "<rootDir>/__mocks__/fileMock.cjs"
  },

  testMatch: [
    "**/*.test.js",
    "**/*.test.jsx"
  ],

  clearMocks: true,

  verbose: true
};