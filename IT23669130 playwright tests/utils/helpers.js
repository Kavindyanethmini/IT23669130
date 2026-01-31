/**
 * Helper utility functions for test automation
 */

/**
 * Wait for a specified amount of time
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise}
 */
async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate a random string for testing
 * @param {number} length - Length of random string
 * @returns {string}
 */
function generateRandomString(length) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Clean and normalize text for comparison
 * @param {string} text - Text to clean
 * @returns {string}
 */
function cleanText(text) {
  return text.trim().replace(/\s+/g, ' ');
}

/**
 * Check if text contains Sinhala characters
 * @param {string} text - Text to check
 * @returns {boolean}
 */
function containsSinhalaCharacters(text) {
  // Sinhala Unicode range: U+0D80 to U+0DFF
  const sinhalaRegex = /[\u0D80-\u0DFF]/;
  return sinhalaRegex.test(text);
}

/**
 * Check if text contains only English characters
 * @param {string} text - Text to check
 * @returns {boolean}
 */
function isEnglishOnly(text) {
  const englishRegex = /^[a-zA-Z\s.,!?'"()-]+$/;
  return englishRegex.test(text);
}

/**
 * Format test case ID
 * @param {string} type - Test type (Pos_Fun, Neg_Fun, Pos_UI, Neg_UI)
 * @param {number} number - Test number
 * @returns {string}
 */
function formatTestCaseId(type, number) {
  return `${type}_${String(number).padStart(3, '0')}`;
}

/**
 * Log test information in a formatted way
 * @param {string} testId - Test case ID
 * @param {string} input - Input text
 * @param {string} expected - Expected output
 * @param {string} actual - Actual output
 */
function logTestInfo(testId, input, expected, actual) {
  console.log('='.repeat(80));
  console.log(`Test Case: ${testId}`);
  console.log('-'.repeat(80));
  console.log(`Input:    ${input}`);
  console.log(`Expected: ${expected}`);
  console.log(`Actual:   ${actual}`);
  console.log(`Match:    ${expected === actual ? 'PASS ✓' : 'FAIL ✗'}`);
  console.log('='.repeat(80));
}

/**
 * Calculate string similarity (Levenshtein distance based)
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Similarity percentage (0-100)
 */
function calculateSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  
  if (longer.length === 0) return 100.0;
  
  const editDistance = getEditDistance(longer, shorter);
  return ((longer.length - editDistance) / longer.length) * 100;
}

/**
 * Calculate Levenshtein distance between two strings
 * @param {string} str1 - First string
 * @param {string} str2 - Second string
 * @returns {number} - Edit distance
 */
function getEditDistance(str1, str2) {
  const matrix = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

module.exports = {
  wait,
  generateRandomString,
  cleanText,
  containsSinhalaCharacters,
  isEnglishOnly,
  formatTestCaseId,
  logTestInfo,
  calculateSimilarity,
  getEditDistance
};
