import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class LinkifyPage extends BasePage {
  // Locators for Linkify page text elements
  private readonly TEXT1_ID = 'io.appium.android.apis:id/text1';
  private readonly TEXT2_ID = 'io.appium.android.apis:id/text2';
  private readonly TEXT3_ID = 'io.appium.android.apis:id/text3';
  private readonly TEXT4_ID = 'io.appium.android.apis:id/text4';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Get text from Text1 element
   */
  async getText1(): Promise<string> {
    return await this.getTextByResourceId(this.TEXT1_ID);
  }

  /**
   * Get text from Text2 element
   */
  async getText2(): Promise<string> {
    return await this.getTextByResourceId(this.TEXT2_ID);
  }

  /**
   * Get text from Text3 element
   */
  async getText3(): Promise<string> {
    return await this.getTextByResourceId(this.TEXT3_ID);
  }

  /**
   * Get text from Text4 element
   */
  async getText4(): Promise<string> {
    return await this.getTextByResourceId(this.TEXT4_ID);
  }

  /**
   * Verify Text1 element exists
   */
  async isText1Displayed(): Promise<boolean> {
    return await this.isElementExistByResourceId(this.TEXT1_ID);
  }

  /**
   * Verify Text2 element exists
   */
  async isText2Displayed(): Promise<boolean> {
    return await this.isElementExistByResourceId(this.TEXT2_ID);
  }

  /**
   * Verify Text3 element exists
   */
  async isText3Displayed(): Promise<boolean> {
    return await this.isElementExistByResourceId(this.TEXT3_ID);
  }

  /**
   * Verify Text4 element exists
   */
  async isText4Displayed(): Promise<boolean> {
    return await this.isElementExistByResourceId(this.TEXT4_ID);
  }

  /**
   * Verify all text elements exist on Linkify page
   */
  async verifyAllTextsExist(): Promise<boolean> {
    const text1Exists = await this.isText1Displayed();
    const text2Exists = await this.isText2Displayed();
    const text3Exists = await this.isText3Displayed();
    const text4Exists = await this.isText4Displayed();
    
    return text1Exists && text2Exists && text3Exists && text4Exists;
  }

  /**
   * Get all text values from Linkify page
   */
  async getAllTexts(): Promise<{ text1: string; text2: string; text3: string; text4: string }> {
    return {
      text1: await this.getText1(),
      text2: await this.getText2(),
      text3: await this.getText3(),
      text4: await this.getText4(),
    };
  }

  /**
   * Get text content with labels
   */
  async getFormattedTexts(): Promise<string[]> {
    const texts = await this.getAllTexts();
    return [
      `Text 1: ${texts.text1}`,
      `Text 2: ${texts.text2}`,
      `Text 3: ${texts.text3}`,
      `Text 4: ${texts.text4}`,
    ];
  }

  /**
   * Verify specific text content exists
   */
  async verifyTextContent(textNumber: 1 | 2 | 3 | 4, expectedContent: string): Promise<boolean> {
    let actualText: string;
    
    switch (textNumber) {
      case 1:
        actualText = await this.getText1();
        break;
      case 2:
        actualText = await this.getText2();
        break;
      case 3:
        actualText = await this.getText3();
        break;
      case 4:
        actualText = await this.getText4();
        break;
    }
    
    return actualText.includes(expectedContent);
  }

  /**
   * Count how many text elements are displayed
   */
  async countDisplayedTexts(): Promise<number> {
    let count = 0;
    if (await this.isText1Displayed()) count++;
    if (await this.isText2Displayed()) count++;
    if (await this.isText3Displayed()) count++;
    if (await this.isText4Displayed()) count++;
    return count;
  }
}
