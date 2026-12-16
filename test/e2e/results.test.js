const assert = require('node:assert/strict');
const { afterEach, beforeEach, describe, it } = require('mocha');
const createDriver = require('../support/createDriver');
const ResultsPage = require('../../src/pages/resultsPage');

describe('Results page', () => {
    let driver;
    let resultsPage;

    beforeEach(async () => {
        driver = await createDriver();
        await driver.get('http://127.0.0.1:4173/results');
        resultsPage = ResultsPage(driver);
    });

    afterEach(async () => {
        if (driver) {
            await driver.quit();
            driver = undefined;
        }
    });

    it('Sebagai user, saya dapat melihat hasil data results dengan nama alice dan carol status aktif', async () => {
        const rows = await resultsPage.readVisibleRows();

        assert.deepEqual(rows, [
            'Alice | Active',
            'Carol | Active'
        ]);
    });
});
