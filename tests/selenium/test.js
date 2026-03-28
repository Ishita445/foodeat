const { Builder, By, Key, until } = require('selenium-webdriver');

async function runTest() {
    let driver = await new Builder().forBrowser('chrome').build();
    try {
        await driver.get('http://localhost:5173/login');
        
        // Find email and password fields
        await driver.findElement(By.name('email')).sendKeys('test@example.com');
        await driver.findElement(By.name('password')).sendKeys('password123', Key.RETURN);

        // Wait for login to complete or error to show
        await driver.wait(until.titleIs('Home - FOOD EAT'), 5000);
        console.log('Login Test Passed!');
    } catch (error) {
        console.log('Login Test Failed:', error.message);
    } finally {
        await driver.quit();
    }
}

runTest();
