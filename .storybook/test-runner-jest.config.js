const { getJestConfig } = require('@storybook/test-runner');
const base = getJestConfig();
const executablePath = process.env.PAY_SDK_CHROMIUM_PATH;
module.exports = {
  ...base,
  ...(process.env.PAY_SDK_STORY_FILES
    ? {
        testMatch: process.env.PAY_SDK_STORY_FILES.split(';').map(
          (file) => `<rootDir>/stories/${file}`
        ),
      }
    : {}),
  testEnvironmentOptions: {
    ...base.testEnvironmentOptions,
    'jest-playwright': {
      ...base.testEnvironmentOptions['jest-playwright'],
      ...(executablePath ? { launchOptions: { executablePath } } : {}),
    },
  },
};
