const checkoutLocators = require('../locators/checkoutLocators');

const submitForm = async (driver) => {
  const button = await driver.wait(async () => {
    const buttons = await driver.findElements(
      checkoutLocators.submitButton
    );

    if (buttons.length === 0) return false;

    const submitButton = buttons[0];
    const isVisible = await submitButton.isDisplayed();
    const isEnabled = await submitButton.isEnabled();

    return isVisible && isEnabled ? submitButton : false;
  }, 10_000);

  await button.click();
};

const getStatusText = async (driver) => {
  const statusLabel = await driver.findElement(
    checkoutLocators.statusLabel
  );

  return statusLabel.getText();
};

module.exports = { submitForm, getStatusText };
