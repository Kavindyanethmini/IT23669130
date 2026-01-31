# Singlish to Sinhala Translator - Automated Testing Suite

**Student ID:** IT23669130  
**Course:** IT3040 - ITPM  
**Assignment:** Assignment 1 - Semester 1  
**System Under Test:** [SwiftTranslator - Singlish to Sinhala Converter](https://www.swifttranslator.com/)

## 📋 Overview

This project contains automated test cases for testing the Singlish to Sinhala translation system using Playwright. The test suite includes:

- **24 Positive Functional Test Cases** - Testing correct conversion scenarios
- **10 Negative Functional Test Cases** - Testing failure scenarios and edge cases  
- **1 UI Test Case** - Testing user interface behavior

## 🎯 Test Coverage

### Categories Covered:
- ✅ Sentence structures (simple, compound, complex)
- ✅ Interrogative and imperative forms
- ✅ Positive and negative sentences
- ✅ Daily language usage
- ✅ Greetings, requests, and responses
- ✅ Word combinations and phrases
- ✅ Grammatical forms (tense, negation, pronouns)
- ✅ Input length variations (short, medium, long)
- ✅ Mixed language content
- ✅ Punctuation and formatting
- ✅ Security testing (injection attempts)
- ✅ UI behavior and real-time updates

## 📦 Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for cloning the repository)

To verify installation:
```bash
node --version
npm --version
```

## 🚀 Installation

### Step 1: Clone the Repository
```bash
git clone <YOUR_REPOSITORY_URL>
cd translator-automation
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install Playwright and all required dependencies.

### Step 3: Install Playwright Browsers
```bash
npx playwright install
```

This downloads the necessary browser binaries for testing.

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (See Browser)
```bash
npm run test:headed
```

### Run Tests in UI Mode (Interactive)
```bash
npm run test:ui
```

### Run Specific Test Suites

**Positive Functional Tests Only:**
```bash
npm run test:positive
```

**Negative Functional Tests Only:**
```bash
npm run test:negative
```

**UI Tests Only:**
```bash
npm run test:ui-tests
```

### Run in Debug Mode
```bash
npm run test:debug
```

### View Test Report
After running tests, view the HTML report:
```bash
npm run test:report
```

## 📁 Project Structure

```
translator-automation/
│
├── tests/                          # Test files
│   ├── positive-functional.spec.js # 24 positive test cases
│   ├── negative-functional.spec.js # 10 negative test cases
│   └── ui-tests.spec.js           # 1+ UI test cases
│
├── page-objects/                   # Page Object Model
│   └── translator-page.js         # Translator page class
│
├── test-results/                   # Auto-generated test results
├── playwright-report/              # Auto-generated HTML reports
│
├── package.json                    # Project dependencies
├── playwright.config.js           # Playwright configuration
└── README.md                       # This file
```

## 📝 Test Case Details

### Positive Functional Test Cases (24)

| Test ID | Test Name | Input Length | Category |
|---------|-----------|--------------|----------|
| Pos_Fun_001 | Simple present tense sentence | S | Daily language |
| Pos_Fun_002 | Simple sentence with need expression | S | Daily language |
| Pos_Fun_003 | Compound sentence with conjunction | M | Compound sentence |
| Pos_Fun_004 | Compound sentence with multiple actions | M | Compound sentence |
| Pos_Fun_005 | Complex sentence with conditional clause | S | Complex sentence |
| Pos_Fun_006 | Complex sentence with weather condition | S | Complex sentence |
| Pos_Fun_007 | Complex sentence with cause-effect | M | Complex sentence |
| Pos_Fun_008 | Interrogative sentence - greeting question | S | Interrogative |
| Pos_Fun_009 | Interrogative sentence with time reference | S | Interrogative |
| Pos_Fun_010 | Interrogative about action correctness | S | Interrogative |
| Pos_Fun_011 | Imperative sentence - immediate command | S | Imperative |
| Pos_Fun_012 | Imperative sentence - urgency command | S | Imperative |
| Pos_Fun_013 | Imperative sentence - request to speak | S | Imperative |
| Pos_Fun_014 | Imperative sentence - giving command | S | Imperative |
| Pos_Fun_015 | Positive statement in present tense | S | Positive statement |
| Pos_Fun_016 | Positive statement with future action | S | Positive statement |
| Pos_Fun_017 | Positive statement with second person | S | Positive statement |
| Pos_Fun_018 | Negative statement refusing action | S | Negative statement |
| Pos_Fun_019 | Negative statement declining to come | S | Negative statement |
| Pos_Fun_020 | Negative statement with second person | S | Negative statement |
| Pos_Fun_021 | Traditional greeting conversion | S | Greetings |
| Pos_Fun_022 | Morning greeting conversion | S | Greetings |
| Pos_Fun_023 | Informal greeting question | S | Greetings |
| Pos_Fun_024 | Polite request for help | S | Request |

### Negative Functional Test Cases (10)

| Test ID | Test Name | Category |
|---------|-----------|----------|
| Neg_Fun_001 | Completely misspelled words | Robustness |
| Neg_Fun_002 | Mixed random English and Singlish | Mixed language |
| Neg_Fun_003 | Only English sentence | Language detection |
| Neg_Fun_004 | Extremely long word without spaces | Formatting |
| Neg_Fun_005 | Excessive punctuation | Formatting |
| Neg_Fun_006 | Mixed case letters irregularly | Formatting |
| Neg_Fun_007 | SQL injection attempt | Security |
| Neg_Fun_008 | Script tag injection | Security |
| Neg_Fun_009 | Input with null characters | Security |
| Neg_Fun_010 | Very long paragraph over 2000 chars | Robustness |

### UI Test Cases (1+)

| Test ID | Test Name | Focus |
|---------|-----------|-------|
| Pos_UI_0001 | Multiple conversions in sequence | Sequential operations |
| Pos_UI_0002 | Real-time output updates while typing | Real-time behavior |
| Pos_UI_0003 | Clear input clears output | Clear functionality |
| Pos_UI_0004 | Input field accepts Singlish text | Input handling |
| Pos_UI_0005 | Output field displays Sinhala Unicode | Output display |

## ⚙️ Configuration

The tests are configured in `playwright.config.js`:

- **Browser**: Chromium (Desktop Chrome)
- **Timeout**: 30 seconds per test
- **Base URL**: https://www.swifttranslator.com/
- **Screenshots**: On failure only
- **Videos**: On failure only
- **Trace**: On first retry

## 📊 Test Results

After running tests, results are available in:

1. **Console Output** - Real-time test execution results
2. **HTML Report** - Detailed visual report (`playwright-report/`)
3. **JSON Report** - Machine-readable results (`test-results/test-results.json`)

To view the HTML report:
```bash
npx playwright show-report
```

## 🔍 Important Notes

### Element Selectors
The test suite uses flexible selectors that should work with the translator interface. If selectors need adjustment:

1. Open the website in a browser
2. Inspect the input and output elements
3. Update selectors in `page-objects/translator-page.js`

### Real-time Conversion
The translator updates output in real-time as you type. Tests include appropriate wait times to allow conversion to complete.

### Expected Outputs
All expected Sinhala outputs are defined in the test files. They are based on proper Singlish to Sinhala conversion rules as per the application's Help page.

## 🐛 Troubleshooting

### Tests Fail Due to Selectors
If tests cannot find elements:
1. Inspect the actual website
2. Update selectors in `page-objects/translator-page.js`
3. Look for input fields and output display areas

### Timeout Errors
If tests timeout:
1. Increase timeout in `playwright.config.js`
2. Check internet connection
3. Verify website is accessible

### Browser Issues
If browser installation fails:
```bash
npx playwright install --force
```

## 📧 Contact

**Student:** IT23669130  
**Institution:** SLIIT  
**Course:** BSc (Hons) in Information Technology - Year 3

## 📄 License

This project is created for academic purposes as part of IT3040 - ITPM course assignment.

---

**Last Updated:** February 2025  
**Assignment Deadline:** 1st February 2025
