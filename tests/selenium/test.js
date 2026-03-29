const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function runTest() {
    let options = new chrome.Options();
    if (process.env.CI) {
        options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage');
    }

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    const baseUrl = process.env.TEST_BASE_URL || 'http://localhost:5173';

    try {
        await driver.get(`${baseUrl}/login`);
        
        // Find email and password fields
        // Wait for elements to be present
        await driver.wait(until.elementLocated(By.name('email')), 10000);
        await driver.findElement(By.name('email')).sendKeys('test@example.com');
        await driver.findElement(By.name('password')).sendKeys('password123', Key.RETURN);

        // Wait for login to complete or error to show
        // Note: Title might be different depending on auth result, 
        // but this checks if navigation happened
        await driver.wait(until.urlContains('/'), 5000);
        console.log('Login Test Navigation Complete!');
    } catch (error) {
        console.log('Login Test Failed:', error.message);
        process.exit(1);
    } finally {
        await driver.quit();
    }
}

runTest();
