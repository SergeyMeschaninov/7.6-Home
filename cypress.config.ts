import { defineConfig } from "cypress";

export default defineConfig({
  "retries": 2,
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    viewportWidth: 1366,
  },
});
