import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class ContentPage extends BasePage {
  // Locators
  private readonly CONTENT_MENU = 'Content';
  private readonly STORAGE_MENU = 'Storage';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Navigate to Content menu
   */
  async navigateToContent() {
    await this.clickByText(this.CONTENT_MENU);
  }

  /**
   * Navigate to Storage submenu
   */
  async navigateToStorage() {
    await this.clickByText(this.STORAGE_MENU);
  }

  /**
   * Verify Content menu exists
   */
  async isContentMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.CONTENT_MENU);
  }

  /**
   * Verify Storage menu exists
   */
  async isStorageMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.STORAGE_MENU);
  }
}
