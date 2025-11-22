import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class AnimationPage extends BasePage {
  // Locators
  private readonly ANIMATION_MENU = 'Animation';
  private readonly HIDE_SHOW_ANIMATIONS = 'Hide-Show Animations';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Navigate to Animation menu
   */
  async navigateToAnimation() {
    await this.clickByText(this.ANIMATION_MENU);
  }

  /**
   * Navigate to Hide-Show Animations submenu
   */
  async navigateToHideShowAnimations() {
    await this.clickByText(this.HIDE_SHOW_ANIMATIONS);
  }

  /**
   * Verify Animation menu exists
   */
  async isAnimationMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.ANIMATION_MENU);
  }

  /**
   * Verify Hide-Show Animations menu exists
   */
  async isHideShowAnimationsMenuDisplayed(): Promise<boolean> {
    return await this.isElementExistByText(this.HIDE_SHOW_ANIMATIONS);
  }
}
