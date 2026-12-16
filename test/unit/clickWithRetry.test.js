const { expect } = require('chai');
const sinon = require('sinon');
const { By, error } = require('selenium-webdriver');
const { performance } = require('node:perf_hooks');
const clickWithRetry = require('../../src/helpers/clickWithRetry');

const captureError = async (promise) => {
  try {
    await promise;
  } catch (err) {
    return err;
  }

  return undefined;
};

describe('clickWithRetry', () => {
  const locator = By.css('#submit');

  afterEach(() => {
    sinon.restore();
  });

  it('mengulang error sementara dan mencari ulang elemen', async () => {
    const click = sinon.stub();
    click.onCall(0).rejects(
      new error.ElementClickInterceptedError('button is covered')
    );
    click.onCall(1).rejects(
      new error.StaleElementReferenceError('element was replaced')
    );
    click.onCall(2).resolves();

    const findElement = sinon.stub().callsFake(async () => ({ click }));
    const driver = { findElement };

    await clickWithRetry(driver, locator, 3, 1);

    expect(findElement.callCount).to.equal(3);
    expect(click.callCount).to.equal(3);
    expect(findElement.alwaysCalledWithExactly(locator)).to.equal(true);
  });

  it('langsung melempar error jika elemen tidak ditemukan', async () => {
    const expectedError = new error.NoSuchElementError('button not found');
    const findElement = sinon.stub().rejects(expectedError);
    const driver = { findElement };
    const caughtError = await captureError(
      clickWithRetry(driver, locator, 3, 1)
    );

    expect(caughtError).to.equal(expectedError);
    expect(findElement.callCount).to.equal(1);
  });

  it('tidak menunggu setelah percobaan terakhir gagal', async () => {
    const expectedError = new error.ElementClickInterceptedError(
      'button is covered'
    );
    const click = sinon.stub().rejects(expectedError);
    const findElement = sinon.stub().callsFake(async () => ({ click }));
    const driver = { findElement };
    const startedAt = performance.now();
    const caughtError = await captureError(
      clickWithRetry(driver, locator, 1, 150)
    );

    const elapsedMs = performance.now() - startedAt;

    expect(caughtError).to.equal(expectedError);
    expect(findElement.callCount).to.equal(1);
    expect(elapsedMs).to.be.below(100);
  });

});
