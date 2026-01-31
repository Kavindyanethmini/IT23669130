class TranslatorPage {
  constructor(page) {
    this.page = page;
    // Update these selectors based on actual website inspection
    this.inputField = page.locator('#singlish-input, textarea[placeholder*="Singlish"], textarea[placeholder*="Type"]').first();
    this.outputField = page.locator('#sinhala-output, .sinhala-output, div[class*="output"]').first();
    this.clearButton = page.locator('button:has-text("Clear"), button:has-text("Reset")').first();
  }

  async navigate() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async enterInput(text) {
    await this.inputField.clear();
    await this.inputField.fill(text);
    // Wait for real-time conversion
    await this.page.waitForTimeout(1500);
  }

  async typeSlowly(text, delay = 100) {
    await this.inputField.clear();
    await this.inputField.type(text, { delay });
    await this.page.waitForTimeout(500);
  }

  async getOutput() {
    // Wait for output to be generated
    await this.page.waitForTimeout(1000);
    
    // Try multiple strategies to get the output
    let output = '';
    
    try {
      output = await this.outputField.textContent();
    } catch (e) {
      try {
        output = await this.outputField.innerText();
      } catch (e2) {
        console.log('Could not get output text');
      }
    }
    
    return output ? output.trim() : '';
  }

  async clearInput() {
    try {
      if (await this.clearButton.isVisible({ timeout: 2000 })) {
        await this.clearButton.click();
      } else {
        await this.inputField.clear();
      }
    } catch (e) {
      await this.inputField.clear();
    }
    await this.page.waitForTimeout(500);
  }

  async isOutputVisible() {
    try {
      return await this.outputField.isVisible({ timeout: 2000 });
    } catch (e) {
      return false;
    }
  }

  async getInputValue() {
    return await this.inputField.inputValue();
  }
}

module.exports = { TranslatorPage };
