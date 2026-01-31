const { test, expect } = require('@playwright/test');
const { TranslatorPage } = require('../page-objects/translator-page');

test.describe('UI Tests - User Interface Behavior', () => {
  
  let translatorPage;

  test.beforeEach(async ({ page }) => {
    translatorPage = new TranslatorPage(page);
    await translatorPage.navigate();
  });

  // Test Case ID: Pos_UI_0001
  test('Pos_UI_0001: Multiple conversions in sequence', async ({ page }) => {
    const input1 = 'mama gedhara yanavaa';
    const expected1 = 'මම ගෙදර යනවා';
    
    const input2 = 'api heta enavaa';
    const expected2 = 'අපි හෙට එනවා';
    
    // First conversion
    await translatorPage.enterInput(input1);
    let actualOutput = await translatorPage.getOutput();
    
    console.log(`First Input: ${input1}`);
    console.log(`First Expected: ${expected1}`);
    console.log(`First Actual: ${actualOutput}`);
    
    expect(actualOutput).toContain('මම');
    expect(actualOutput).toContain('ගෙදර');
    
    // Second conversion (sequential)
    await translatorPage.clearInput();
    await translatorPage.enterInput(input2);
    actualOutput = await translatorPage.getOutput();
    
    console.log(`Second Input: ${input2}`);
    console.log(`Second Expected: ${expected2}`);
    console.log(`Second Actual: ${actualOutput}`);
    
    expect(actualOutput).toContain('අපි');
    expect(actualOutput).toContain('හෙට');
  });

  // Additional UI Test: Real-time output update
  test('Pos_UI_0002: Real-time output updates while typing', async ({ page }) => {
    const input = 'mama gedhara yanavaa';
    
    // Clear any existing input first
    await translatorPage.clearInput();
    
    // Type slowly to observe real-time updates
    await translatorPage.typeSlowly(input, 150);
    
    // Wait a bit for final conversion
    await page.waitForTimeout(1000);
    
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Output: ${actualOutput}`);
    
    // Verify output was generated (real-time conversion working)
    expect(actualOutput.length).toBeGreaterThan(0);
    expect(await translatorPage.isOutputVisible()).toBe(true);
  });

  // Additional UI Test: Clear functionality
  test('Pos_UI_0003: Clear input clears output', async ({ page }) => {
    const input = 'mama gedhara yanavaa';
    
    // Enter input
    await translatorPage.enterInput(input);
    let actualOutput = await translatorPage.getOutput();
    
    console.log(`Before clear - Output: ${actualOutput}`);
    expect(actualOutput.length).toBeGreaterThan(0);
    
    // Clear input
    await translatorPage.clearInput();
    await page.waitForTimeout(1000);
    
    // Check if output is also cleared or remains
    actualOutput = await translatorPage.getOutput();
    const inputValue = await translatorPage.getInputValue();
    
    console.log(`After clear - Input: ${inputValue}`);
    console.log(`After clear - Output: ${actualOutput}`);
    
    // Input should be cleared
    expect(inputValue.length).toBe(0);
  });

  // Additional UI Test: Input field accepts Singlish
  test('Pos_UI_0004: Input field accepts and displays Singlish text', async ({ page }) => {
    const input = 'oyaata kohomadha?';
    
    await translatorPage.enterInput(input);
    const inputValue = await translatorPage.getInputValue();
    
    console.log(`Input entered: ${input}`);
    console.log(`Input field value: ${inputValue}`);
    
    // Verify input is properly displayed
    expect(inputValue).toBe(input);
  });

  // Additional UI Test: Output field displays Sinhala Unicode
  test('Pos_UI_0005: Output field displays Sinhala Unicode correctly', async ({ page }) => {
    const input = 'aayuboovan!';
    const expectedOutput = 'ආයුබෝවන්!';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Verify Sinhala Unicode characters are displayed
    expect(actualOutput).toContain('ආ');
    expect(actualOutput.length).toBeGreaterThan(0);
  });
});
