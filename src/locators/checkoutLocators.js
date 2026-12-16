const { By } = require('selenium-webdriver');

const checkoutLocators = {
    submitButton: By.id('submit-btn'),
    statusLabel: By.id('status')
}

module.exports = checkoutLocators;