const { defineConfig } = require("cypress");

module.exports = defineConfig({
  retries: 2,
  e2e: {
    baseUrl: "http://127.0.0.1:4173",
    specPattern: "cypress/integration/**/*.spec.ts",
    supportFile: false,
  },
});
