import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class AccessibilityPage extends BasePage {
  // Locators
  private readonly ACCESSIBILITY_MENU = 'Accessibility';
  private readonly ACCESSIBILITY_SERVICE = 'Accessibility Service';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Navigate to Accessibility menu
   */
  async navigateToAccessibility() {
    await this.clickByText(this.ACCESSIBILITY_MENU);
  }

  /**
   * Navigate to Accessibility Service submenu
   */
  async navigateToAccessibilityService() {
    await this.clickByText(this.ACCESSIBILITY_SERVICE);
  }

  /**
   * Verify Accessibility menu exists
   */
  async isAccessibilityMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.ACCESSIBILITY_MENU);
  }

  /**
   * Verify Accessibility Service menu exists
   */
  async isAccessibilityServiceMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.ACCESSIBILITY_SERVICE);
  }
}
