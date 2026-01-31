const { test, expect } = require('@playwright/test');
const { TranslatorPage } = require('../page-objects/translator-page');

test.describe('Negative Functional Tests - Conversion Failures and Edge Cases', () => {
  
  let translatorPage;

  test.beforeEach(async ({ page }) => {
    translatorPage = new TranslatorPage(page);
    await translatorPage.navigate();
  });

  // Test Case ID: Neg_Fun_001
  test('Neg_Fun_001: Completely misspelled words', async ({ page }) => {
    const input = 'mmaa gdra ynva';
    const expectedOutput = 'මම ගෙදර යනවා'; // What it should be if correct
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected (if correct): ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    // This test expects the conversion to be incorrect/garbled
    expect(actualOutput).not.toBe(expectedOutput);
  });

  // Test Case ID: Neg_Fun_002
  test('Neg_Fun_002: Mixed random English and Singlish', async ({ page }) => {
    const input = 'hello mama going gedhara now';
    const expectedProperOutput = 'hello මම යනවා ගෙදර දැන්'; // Proper mixed conversion
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected (proper): ${expectedProperOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Document the actual mixed output behavior
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_003
  test('Neg_Fun_003: Only English sentence', async ({ page }) => {
    const input = 'I am going home today.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Actual: ${actualOutput}`);
    
    // English should not convert properly to Sinhala
    // Document what happens
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_004
  test('Neg_Fun_004: Extremely long word without spaces', async ({ page }) => {
    const input = 'mamagedharayanavaaoyaaekaaenavadhaapiyamuhetaenavaadhoennneeepaamataepaakiyannavaadha';
    const expectedIfProper = 'මම ගෙදර යනවා ඔයා එකා එනවද අපි යමු හෙට එනවාද ඔන්න්නේ එපා මට එපා කියන්නවාද';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected (if spaced properly): ${expectedIfProper}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Without spaces, conversion should be problematic
    expect(actualOutput).not.toBe(expectedIfProper);
  });

  // Test Case ID: Neg_Fun_005
  test('Neg_Fun_005: Excessive punctuation', async ({ page }) => {
    const input = 'mama!!!! gedhara????? yanavaa.....';
    const expectedClean = 'මම ගෙදර යනවා.'; // Clean version
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected (clean): ${expectedClean}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Check if excessive punctuation causes issues
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_006
  test('Neg_Fun_006: Mixed case letters irregularly', async ({ page }) => {
    const input = 'MaMa GeDhArA YaNaVaA';
    const expectedOutput = 'මම ගෙදර යනවා';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Mixed case might cause conversion issues
    // Document the actual behavior
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_007
  test('Neg_Fun_007: SQL injection attempt', async ({ page }) => {
    const input = "mama'; DROP TABLE users; --";
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Actual: ${actualOutput}`);
    
    // System should handle this safely without executing SQL
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_008
  test('Neg_Fun_008: Script tag injection', async ({ page }) => {
    const input = "<script>alert('test')</script>";
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Actual: ${actualOutput}`);
    
    // System should sanitize and not execute scripts
    expect(actualOutput.length).toBeGreaterThan(0);
    
    // Verify no alert dialog appeared (XSS prevention)
    const dialogs = [];
    page.on('dialog', dialog => dialogs.push(dialog));
    await page.waitForTimeout(2000);
    expect(dialogs.length).toBe(0);
  });

  // Test Case ID: Neg_Fun_009
  test('Neg_Fun_009: Input with null characters', async ({ page }) => {
    const input = 'mama\0gedhara';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Actual: ${actualOutput}`);
    
    // Null characters should be handled safely
    expect(actualOutput.length).toBeGreaterThan(0);
  });

  // Test Case ID: Neg_Fun_010
  test('Neg_Fun_010: Very long paragraph over 2000 chars', async ({ page }) => {
    // Create a 2000+ character Singlish paragraph
    const longParagraph = 'mama gedhara yanavaa. api kaeema kanna yanavaa. '.repeat(50);
    
    await translatorPage.enterInput(longParagraph);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input length: ${longParagraph.length} characters`);
    console.log(`Output length: ${actualOutput.length} characters`);
    console.log(`First 100 chars of output: ${actualOutput.substring(0, 100)}`);
    
    // System should handle large input without crashing
    // Check if it processes or truncates
    expect(actualOutput.length).toBeGreaterThan(0);
  });
});
