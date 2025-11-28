import { Builder, By, Key, until } from 'selenium-webdriver';
import assert from 'assert';

(async function automationTest() {
    let driver = await new Builder().forBrowser('chrome').build();

    const logStep = (step, message) => console.log(`[STEP ${step}] ${message}`);
    const logPass = (message) => console.log(`PASS: ${message}`);

    try {
        logStep(1, "Navigating to 'https://app.cloudqa.io/home/AutomationPracticeForm'..");
        await driver.get('https://app.cloudqa.io/home/AutomationPracticeForm');
        await driver.wait(until.elementLocated(By.css('body')), 10000);
        logPass("Page loaded successfully.");

        logStep(2, "Locating and filling 'First Name' field..");
        let firstNameInput = await driver.findElement(By.xpath("//label[normalize-space()='First Name']/following::input[1]"));
        await firstNameInput.sendKeys('Saksham');
        logPass("Entered 'Saksham' into First Name.");

        logStep(3, "Locating and filling 'Last Name' field..");
        let lastNameInput = await driver.findElement(By.xpath("//label[normalize-space()='Last Name']/following::input[1]"));
        await lastNameInput.sendKeys('Agrawal');
        logPass("Entered 'Agrawal' into Last Name.");

        logStep(4, "Locating and filling 'Mobile #' field..");
        let mobileInput = await driver.findElement(By.xpath("//label[normalize-space()='Mobile #']/following::input[1]"));
        await mobileInput.sendKeys('1234567890');
        logPass("Entered '1234567890' into Mobile #.");

        logStep(5, "Verifying input values..");
        
        let fNameValue = await firstNameInput.getAttribute('value');
        let lNameValue = await lastNameInput.getAttribute('value');
        let mobileValue = await mobileInput.getAttribute('value');
        assert.strictEqual(fNameValue, 'Saksham', 'First name mismatch');
        assert.strictEqual(lNameValue, 'Agrawal', 'Last name mismatch');
        assert.strictEqual(mobileValue, '1234567890', 'Mobile mismatch');
        logPass("All values match expected input.");

        console.log("\n==================================================");
        console.log("RESULT: TEST COMPLETED SUCCESSFULLY ");

    } catch (error) {
        console.error('\nTEST FAILED:', error);
    } finally {
        await driver.quit();
    }
})();