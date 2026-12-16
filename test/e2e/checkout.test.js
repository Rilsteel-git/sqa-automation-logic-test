const test = require('node:test');
const assert = require('node:assert/strict');
const createDriver = require('../support/createDriver');
const { submitForm, getStatusText } = require('../../src/pages/checkoutPage')

test('checkout berhasil setelah tombol submit aktif', async () =>  {
    const driver = await  createDriver();

    try {
        await driver.get('http://127.0.0.1:4173/checkout');
        await submitForm(driver);

        const statusText = await getStatusText(driver);
        assert.equal(statusText, 'Order placed.');
    } finally {
        await driver.quit();
    }
})
