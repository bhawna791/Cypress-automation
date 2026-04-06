const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      config.env.ELECTRON_EXTRA_LAUNCH_ARGS = '--disable-gpu'

      return config;
    }
  }})