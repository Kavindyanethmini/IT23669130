const { test, expect } = require('@playwright/test');
const { TranslatorPage } = require('../page-objects/translator-page');

test.describe('Positive Functional Tests - Singlish to Sinhala Conversion', () => {
  
  let translatorPage;

  test.beforeEach(async ({ page }) => {
    translatorPage = new TranslatorPage(page);
    await translatorPage.navigate();
  });

  // Test Case ID: Pos_Fun_001
  test('Pos_Fun_001: Simple present tense sentence conversion', async ({ page }) => {
    const input = 'mama gedhara yanavaa.';
    const expectedOutput = 'මම ගෙදර යනවා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_002
  test('Pos_Fun_002: Simple sentence with need expression', async ({ page }) => {
    const input = 'mata bath oonee.';
    const expectedOutput = 'මට බත් ඕනී.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_003
  test('Pos_Fun_003: Compound sentence with conjunction', async ({ page }) => {
    const input = 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee.';
    const expectedOutput = 'මම ගෙදර යනවා, හැබැයි වහින නිසා දැන්ම යන්නේ නෑ.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_004
  test('Pos_Fun_004: Compound sentence with multiple actions', async ({ page }) => {
    const input = 'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.';
    const expectedOutput = 'අපි කෑම කන්න යනවා සහ පස්සේ චිත්‍රපටයකුත් බලනවා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_005
  test('Pos_Fun_005: Complex sentence with conditional clause', async ({ page }) => {
    const input = 'oya enavaanam mama balan innavaa.';
    const expectedOutput = 'ඔයා එනවානම් මම බලන් ඉන්නවා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_006
  test('Pos_Fun_006: Complex sentence with weather condition', async ({ page }) => {
    const input = 'vaessa unath api yanna epaeyi.';
    const expectedOutput = 'වැස්ස උනත් අපි යන්න එපැයි.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_007
  test('Pos_Fun_007: Complex sentence with cause-effect', async ({ page }) => {
    const input = 'mama sunaQQgu vunee maarga thadhabadhaya nisaa.';
    const expectedOutput = 'මම සුනංගු වුනේ මාර්ග තදබදය නිසා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_008
  test('Pos_Fun_008: Interrogative sentence - greeting question', async ({ page }) => {
    const input = 'oyaata kohomadha?';
    const expectedOutput = 'ඔයාට කොහොමද?';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_009
  test('Pos_Fun_009: Interrogative sentence with time reference', async ({ page }) => {
    const input = 'oyaa kavadhdha enna hithan inne?';
    const expectedOutput = 'ඔයා කවද්ද එන්න හිතන් ඉන්නේ?';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_010
  test('Pos_Fun_010: Interrogative about action correctness', async ({ page }) => {
    const input = 'meeka hariyata vaeda karanavaadha?';
    const expectedOutput = 'මේක හරියට වැඩ කරනවාද?';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_011
  test('Pos_Fun_011: Imperative sentence - immediate command', async ({ page }) => {
    const input = 'vahaama enna.';
    const expectedOutput = 'වහාම එන්න.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_012
  test('Pos_Fun_012: Imperative sentence - urgency command', async ({ page }) => {
    const input = 'issarahata yanna.';
    const expectedOutput = 'ඉස්සරහට යන්න.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_013
  test('Pos_Fun_013: Imperative sentence - request to speak', async ({ page }) => {
    const input = 'mata kiyanna.';
    const expectedOutput = 'මට කියන්න.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_014
  test('Pos_Fun_014: Imperative sentence - giving command', async ({ page }) => {
    const input = 'eeka dhenna.';
    const expectedOutput = 'ඒක දෙන්න.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_015
  test('Pos_Fun_015: Positive statement in present tense', async ({ page }) => {
    const input = 'mama ehema karanavaa.';
    const expectedOutput = 'මම එහෙම කරනවා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_016
  test('Pos_Fun_016: Positive statement with future action', async ({ page }) => {
    const input = 'api heta enavaa.';
    const expectedOutput = 'අපි හෙට එනවා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_017
  test('Pos_Fun_017: Positive statement with second person', async ({ page }) => {
    const input = 'oyaa eeka hariyata kiyavalaa.';
    const expectedOutput = 'ඔයා ඒක හරියට කියවලා.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_018
  test('Pos_Fun_018: Negative statement refusing action', async ({ page }) => {
    const input = 'mama ehema karannee naehae.';
    const expectedOutput = 'මම එහෙම කරන්නේ නැහැ.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_019
  test('Pos_Fun_019: Negative statement declining to come', async ({ page }) => {
    const input = 'api heta ennee naehae.';
    const expectedOutput = 'අපි හෙට එන්නේ නැහැ.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_020
  test('Pos_Fun_020: Negative statement with second person', async ({ page }) => {
    const input = 'oyaa eeka hariyata kiyavalaa naehae.';
    const expectedOutput = 'ඔයා ඒක හරියට කියවලා නැහැ.';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_021
  test('Pos_Fun_021: Traditional greeting conversion', async ({ page }) => {
    const input = 'aayuboovan!';
    const expectedOutput = 'ආයුබෝවන්!';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_022
  test('Pos_Fun_022: Morning greeting conversion', async ({ page }) => {
    const input = 'suba udhaeesanak!';
    const expectedOutput = 'සුබ උදෑසනක්!';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_023
  test('Pos_Fun_023: Informal greeting question', async ({ page }) => {
    const input = 'kohomadha oyaata?';
    const expectedOutput = 'කොහොමද ඔයාට?';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });

  // Test Case ID: Pos_Fun_024
  test('Pos_Fun_024: Polite request for help', async ({ page }) => {
    const input = 'mata udhavvak karanna puLuvandha?';
    const expectedOutput = 'මට උදව්වක් කරන්න පුළුවන්ද?';
    
    await translatorPage.enterInput(input);
    const actualOutput = await translatorPage.getOutput();
    
    console.log(`Input: ${input}`);
    console.log(`Expected: ${expectedOutput}`);
    console.log(`Actual: ${actualOutput}`);
    
    expect(actualOutput).toBe(expectedOutput);
  });
});
