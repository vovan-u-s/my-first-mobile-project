import { Browser } from 'webdriverio';

export class BasePage {
  protected driver: Browser;

  constructor(driver: Browser) {
    this.driver = driver;
  }

  /**
   * Find element by resource ID
   */
  async findByResourceId(resourceId: string) {
    const selector = `android=new UiSelector().resourceId("${resourceId}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by text
   */
  async findByText(text: string) {
    const selector = `android=new UiSelector().text("${text}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by accessibility ID
   */
  async findByAccessibilityId(accessibilityId: string) {
    return await this.driver.$(`~${accessibilityId}`);
  }

  /**
   * Find element by text containing (partial text match)
   * Good for long text or when exact match is difficult
   */
  async findByTextContains(partialText: string) {
    const selector = `android=new UiSelector().textContains("${partialText}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by text matching (regex pattern)
   * Good for dynamic text or pattern matching
   */
  async findByTextMatches(regex: string) {
    const selector = `android=new UiSelector().textMatches("${regex}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by text starting with
   * Good for finding text that starts with specific string
   */
  async findByTextStartsWith(startText: string) {
    const selector = `android=new UiSelector().textStartsWith("${startText}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by class name and text
   * Good for specific element types with text
   */
  async findByClassAndText(className: string, text: string) {
    const selector = `android=new UiSelector().className("${className}").text("${text}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by description (content-desc)
   * Good for accessibility-enabled elements
   */
  async findByDescription(description: string) {
    const selector = `android=new UiSelector().description("${description}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by class name
   * Good for finding elements by their Android widget type
   */
  async findByClassName(className: string) {
    const selector = `android=new UiSelector().className("${className}")`;
    return await this.driver.$(selector);
  }

  /**
   * Find element by class name and index
   * Good for finding specific instance of a widget type
   */
  async findByClassNameAndIndex(className: string, index: number) {
    const selector = `android=new UiSelector().className("${className}").instance(${index})`;
    return await this.driver.$(selector);
  }

  /**
   * Click on element by text
   */
  async clickByText(text: string) {
    const element = await this.findByText(text);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Click on element by resource ID
   */
  async clickByResourceId(resourceId: string) {
    const element = await this.findByResourceId(resourceId);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Get text from element by resource ID
   */
  async getTextByResourceId(resourceId: string): Promise<string> {
    const element = await this.findByResourceId(resourceId);
    await element.waitForDisplayed({ timeout: 10000 });
    return await element.getText();
  }

  /**
   * Get text from element by text selector
   */
  async getTextByTextSelector(text: string): Promise<string> {
    const element = await this.findByText(text);
    await element.waitForDisplayed({ timeout: 10000 });
    return await element.getText();
  }

  /**
   * Verify element exists by resource ID
   */
  async isElementExistByResourceId(resourceId: string): Promise<boolean> {
    try {
      const element = await this.findByResourceId(resourceId);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by text
   */
  async isElementExistByText(text: string): Promise<boolean> {
    try {
      const element = await this.findByText(text);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by text contains (partial match)
   * RECOMMENDED for long text or when exact match fails
   */
  async isElementExistByTextContains(partialText: string): Promise<boolean> {
    try {
      const element = await this.findByTextContains(partialText);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by text starting with
   * RECOMMENDED for step numbers like "1.", "2." etc
   */
  async isElementExistByTextStartsWith(startText: string): Promise<boolean> {
    try {
      const element = await this.findByTextStartsWith(startText);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by text matching pattern
   * RECOMMENDED for flexible pattern matching
   */
  async isElementExistByTextMatches(regex: string): Promise<boolean> {
    try {
      const element = await this.findByTextMatches(regex);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by description
   * RECOMMENDED when content-desc is available
   */
  async isElementExistByDescription(description: string): Promise<boolean> {
    try {
      const element = await this.findByDescription(description);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Get text using textContains (partial match)
   * RECOMMENDED when exact text selector fails
   */
  async getTextByTextContains(partialText: string): Promise<string> {
    const element = await this.findByTextContains(partialText);
    await element.waitForDisplayed({ timeout: 10000 });
    return await element.getText();
  }

  /**
   * Get text from element by class name
   * RECOMMENDED for getting text from android.widget.FrameLayout or other widgets
   */
  async getTextByClassName(className: string): Promise<string> {
    const element = await this.findByClassName(className);
    await element.waitForDisplayed({ timeout: 10000 });
    return await element.getText();
  }

  /**
   * Get text from element by class name and index
   * RECOMMENDED when multiple elements of same class exist
   */
  async getTextByClassNameAndIndex(className: string, index: number): Promise<string> {
    const element = await this.findByClassNameAndIndex(className, index);
    await element.waitForDisplayed({ timeout: 10000 });
    return await element.getText();
  }

  /**
   * Verify element exists by class name
   * RECOMMENDED for android.widget.FrameLayout validation
   */
  async isElementExistByClassName(className: string): Promise<boolean> {
    try {
      const element = await this.findByClassName(className);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Verify element exists by class name and index
   */
  async isElementExistByClassNameAndIndex(className: string, index: number): Promise<boolean> {
    try {
      const element = await this.findByClassNameAndIndex(className, index);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Wait for element to be displayed
   */
  async waitForElement(selector: string, timeout: number = 10000) {
    const element = await this.driver.$(selector);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  /**
   * Pause execution
   */
  async pause(milliseconds: number) {
    await this.driver.pause(milliseconds);
  }
}
