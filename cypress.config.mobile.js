import { defineConfig } from "cypress";
const baseConfig = require("./cypress.config.js");

module.exports = defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    viewportWidth: 375, // iPhone SE / популярный мобильный
    viewportHeight: 667,
  },
});