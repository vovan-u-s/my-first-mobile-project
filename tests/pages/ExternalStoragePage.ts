import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class ExternalStoragePage extends BasePage {
  // Locators
  private readonly EXTERNAL_STORAGE_ID = 'android:id/text1';
  private readonly CREATE_BUTTON_ID = 'io.appium.android.apis:id/create';
  private readonly DELETE_BUTTON_ID = 'io.appium.android.apis:id/delete';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Tap on External Storage menu
   */
  async tapExternalStorage() {
    await this.clickByResourceId(this.EXTERNAL_STORAGE_ID);
  }

  /**
   * Tap on first Create button (instance 0)
   */
  async tapFirstCreateButton() {
    const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 0);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Tap on first Delete button (instance 0)
   */
  async tapFirstDeleteButton() {
    const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 0);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Tap on second Create button (instance 1)
   */
  async tapSecondCreateButton() {
    const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 1);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Tap on second Delete button (instance 1)
   */
  async tapSecondDeleteButton() {
    const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 1);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Tap on third Create button (instance 2)
   */
  async tapThirdCreateButton() {
    const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 2);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Tap on third Delete button (instance 2)
   */
  async tapThirdDeleteButton() {
    const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 2);
    await element.waitForDisplayed({ timeout: 10000 });
    await element.click();
  }

  /**
   * Check if first Create button is enabled
   */
  async isFirstCreateButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 0);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if first Delete button is enabled
   */
  async isFirstDeleteButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 0);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if second Create button is enabled
   */
  async isSecondCreateButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 1);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if second Delete button is enabled
   */
  async isSecondDeleteButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 1);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if third Create button is enabled
   */
  async isThirdCreateButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.CREATE_BUTTON_ID, 2);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if third Delete button is enabled
   */
  async isThirdDeleteButtonEnabled(): Promise<boolean> {
    try {
      const element = await this.findByResourceIdAndInstance(this.DELETE_BUTTON_ID, 2);
      await element.waitForDisplayed({ timeout: 10000 });
      return await element.isEnabled();
    } catch (error) {
      return false;
    }
  }

  /**
   * Find element by resource ID and instance
   */
  private async findByResourceIdAndInstance(resourceId: string, instance: number) {
    const selector = `android=new UiSelector().resourceId("${resourceId}").instance(${instance})`;
    return await this.driver.$(selector);
  }
}
