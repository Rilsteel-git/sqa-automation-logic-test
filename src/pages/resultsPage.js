const { error } = require('selenium-webdriver');
const resultsLocators = require('../locators/resultsLocators');

const ResultsPage = (driver) => {
    const readVisibleRows = async () => {
        try {
            await driver.wait(async () => {
                const placeholders = await driver.findElements(
                    resultsLocators.placeholderRow
                );
                return placeholders.length === 0;
            }, 5000);
        } catch (err) {
            if (err instanceof error.TimeoutError) {
                return [];
            }

            throw err;
        }

        const rowCount = (
            await driver.findElements(resultsLocators.dataRows)
        ).length;

        const visibleRows = [];

        for (let index = 0; index < rowCount; index += 1) {
            const row = await driver.findElement(
                resultsLocators.dataRowAt(index)
            );

            if (!(await row.isDisplayed())) {
                continue;
            }

            const cells = await row.findElements(resultsLocators.cells);
            const texts = await Promise.all(
                cells.map(async (cell) => (await cell.getText()).trim())
            );
            const rowText = texts.join(' | ');

            if (rowText && rowText !== 'Loading...') {
                visibleRows.push(rowText);
            }
        }

        return visibleRows;
    };

    return { readVisibleRows };
};

module.exports = ResultsPage;
