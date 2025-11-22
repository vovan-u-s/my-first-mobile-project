import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class TextPage extends BasePage {
  // Locators
  private readonly TEXT_MENU = 'Text';
  private readonly LINKIFY_MENU = 'Linkify';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Navigate to Text menu
   */
  async navigateToText() {
    await this.clickByText(this.TEXT_MENU);
  }

  /**
   * Navigate to Linkify submenu
   */
  async navigateToLinkify() {
    await this.clickByText(this.LINKIFY_MENU);
  }

  /**
   * Verify Text menu exists
   */
  async isTextMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.TEXT_MENU);
  }

  /**
   * Verify Linkify menu exists
   */
  async isLinkifyMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.LINKIFY_MENU);
  }
}
