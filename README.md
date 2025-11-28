# Automation Test - Selenium Script Task

This setup contains an automated test script for the CloudQA Automation Practice Form. The test is designed to be resilient to UI changes, satisfying the requirement that tests must keep working even if element positions or HTML attributes (like IDs or Classes) change.

### Technologies
- Language: JavaScript (Node.js)
- Library: Selenium WebDriver
- Browser: Google Chrome

## Key Feature: Robust Locator Strategy

Instead of relying on brittle attributes (like id="fname" or class="input-control"), which are prone to change during development, this script uses Label Anchoring via XPath.

#### How it works:

We locate the input field relative to its visible label text. Since the label text (e.g., "First Name") is designed for the human user, it is the least likely part of the page to change technically.

**The XPath Formula:** ```//label[normalize-space()='Field Name']/following::input[1]```

1. ``//label[normalize-space()='Field Name']``: Finds the label element containing the exact text, ignoring extra whitespace.

2. ``/following::input[1]``: Traverses the DOM to find the very next \<input> tag that appears after that label.

This ensures the test passes even if:
- The developer changes the id or name of the input.
- The input is moved into a different div container.
- The CSS classes are completely rewritten.

### Test Scenario
- Navigates to the target URL.
- Waits for the page body to load.
- Identifies three fields (First Name, Last Name, Mobile #) using the robust XPath strategy.
- Enters sample data into each field.
- Verifies (Asserts) that the data was correctly entered into the browser.
- Reports the status of each step to the console.

> Execute the script using: ```npm start```