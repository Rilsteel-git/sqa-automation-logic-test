const { Builder } = require('selenium-webdriver');

const createDriver = async () => {
  const browser = (process.env.SELENIUM_BROWSER || 'firefox').toLowerCase();

  return new Builder()
    .forBrowser(browser)
    .build();
};

module.exports = createDriver;
