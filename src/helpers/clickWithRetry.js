const { setTimeout: wait } = require('node:timers/promises');
const { error } = require('selenium-webdriver');

const clickWithRetry = async (driver, locator, maxAttempts, delay, signal) => {
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new RangeError('maxAttempts must be an integer of at least 1');
  }

  if (typeof delay !== 'number' || !Number.isFinite(delay) || delay < 0) {
    throw new RangeError('delay must be a non-negative finite number');
  }

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const element = await driver.findElement(locator);
      await element.click();
      return;
    } catch (err) {
      const isRetryable =
        err instanceof error.StaleElementReferenceError ||
        err instanceof error.ElementClickInterceptedError;

      if (!isRetryable || attempt === maxAttempts) {
        throw err;
      }

      await wait(delay, undefined, { signal });
    }
  }
};

module.exports = clickWithRetry;
