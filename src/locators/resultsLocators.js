const { By } = require('selenium-webdriver');

const resultsLocators = {
    placeholderRow: By.css('#results > tr.placeholder'),
    dataRows: By.css('#results > tr:not(.placeholder)'),
    dataRowAt: (index) =>
        By.css(`#results > tr:not(.placeholder):nth-of-type(${index + 1})`),
    cells: By.css('td')
};

module.exports = resultsLocators;
