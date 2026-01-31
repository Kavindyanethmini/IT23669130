# QUICK START GUIDE

## Prerequisites Check
Before starting, verify you have:
- Node.js installed: `node --version` (should be v16+)
- npm installed: `npm --version`

## Installation Steps (5 minutes)

### Step 1: Install Dependencies
```bash
cd translator-automation
npm install
```

### Step 2: Install Playwright Browsers
```bash
npx playwright install
```

### Step 3: Run Tests
```bash
npm test
```

## Common Commands

```bash
# Run all tests
npm test

# Run tests and see browser
npm run test:headed

# Run with interactive UI
npm run test:ui

# Run only positive tests
npm run test:positive

# Run only negative tests
npm run test:negative

# Run only UI tests
npm run test:ui-tests

# View test report
npm run test:report
```

## What to Expect

1. **First Run**: Tests will execute and show results in console
2. **Test Report**: HTML report will be generated in `playwright-report/`
3. **Test Results**: JSON results in `test-results/`

## Important Notes

⚠️ **Element Selectors**: If tests fail to find elements, you need to:
1. Open https://www.swifttranslator.com/ in a browser
2. Right-click the input field → Inspect
3. Note the element's ID, class, or other attributes
4. Update selectors in `page-objects/translator-page.js`

Example:
```javascript
// If the input field has id="singlish-input"
this.inputField = page.locator('#singlish-input');

// If it has class="translator-input"
this.inputField = page.locator('.translator-input');

// If it's a textarea with placeholder
this.inputField = page.locator('textarea[placeholder*="Singlish"]');
```

## Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### "Browser not found" error
```bash
npx playwright install --force
```

### Tests timeout
- Check internet connection
- Verify website is accessible
- Increase timeout in playwright.config.js

### All tests fail
- Verify website is up: https://www.swifttranslator.com/
- Check element selectors in page-objects/translator-page.js
- Run in headed mode to see what's happening: `npm run test:headed`

## Git Setup (For Submission)

1. Create a new public repository on GitHub
2. In the project folder:
```bash
git init
git add .
git commit -m "Initial commit - Assignment 1"
git remote add origin <your-github-repo-url>
git push -u origin main
```

3. Update `GIT_REPOSITORY_LINK.txt` with your repository URL

## Assignment Submission Checklist

- [ ] All tests running successfully
- [ ] Git repository created (PUBLIC)
- [ ] README.md has setup instructions
- [ ] GIT_REPOSITORY_LINK.txt updated
- [ ] Excel file completed with test results
- [ ] All files renamed with registration number
- [ ] Folder zipped for submission

## Need Help?

If you're stuck:
1. Check README.md for detailed instructions
2. Run tests in headed mode to see what's happening
3. Check console logs for error messages
4. Verify website is accessible in your browser

Good luck! 🚀
