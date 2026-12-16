const assert = require('node:assert/strict');
const { afterEach, beforeEach, describe, it } = require('mocha');
const createDriver = require('../support/createDriver');
const { submitForm, getStatusText } = require('../../src/pages/checkoutPage')

describe('Checkout', () => {
    let driver;

    beforeEach(async () => {
        driver = await createDriver();
    });

    afterEach(async () => {
        if (driver) {
            await driver.quit();
            driver = undefined;
        }
    });

    it('Sebagai user, saya dapat submit check out ketika tombol "place order" aktif', async () => {
        await driver.get('http://127.0.0.1:4173/checkout');
        await submitForm(driver);

        const statusText = await getStatusText(driver);
        assert.equal(statusText, 'Order placed.');
    });
});
