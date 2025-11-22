import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class HideShowAnimationsPage extends BasePage {
  // Tab locators
  private readonly TAB_0 = '0';
  private readonly TAB_1 = '1';
  private readonly TAB_2 = '2';
  private readonly TAB_3 = '3';

  // Button locator
  private readonly ADD_NEW_BUTTON_ID = 'io.appium.android.apis:id/addNewButton';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Tap on Tab 0
   */
  async tapOnTab0() {
    await this.clickByText(this.TAB_0);
  }

  /**
   * Tap on Tab 1
   */
  async tapOnTab1() {
    await this.clickByText(this.TAB_1);
  }

  /**
   * Tap on Tab 2
   */
  async tapOnTab2() {
    await this.clickByText(this.TAB_2);
  }

  /**
   * Tap on Tab 3
   */
  async tapOnTab3() {
    await this.clickByText(this.TAB_3);
  }

  /**
   * Click on Show button
   */
  async clickShowButton() {
    await this.clickByResourceId(this.ADD_NEW_BUTTON_ID);
  }

  /**
   * Verify Tab 0 exists
   */
  async isTab0Displayed(): Promise<boolean> {
    return await this.isElementExistByText(this.TAB_0);
  }

  /**
   * Verify Tab 1 exists
   */
  async isTab1Displayed(): Promise<boolean> {
    return await this.isElementExistByText(this.TAB_1);
  }

  /**
   * Verify Tab 2 exists
   */
  async isTab2Displayed(): Promise<boolean> {
    return await this.isElementExistByText(this.TAB_2);
  }

  /**
   * Verify Tab 3 exists
   */
  async isTab3Displayed(): Promise<boolean> {
    return await this.isElementExistByText(this.TAB_3);
  }

  /**
   * Verify Show button exists
   */
  async isShowButtonDisplayed(): Promise<boolean> {
    return await this.isElementExistByResourceId(this.ADD_NEW_BUTTON_ID);
  }

  /**
   * Verify all tabs (0-3) exist
   */
  async verifyAllTabsExist(): Promise<boolean> {
    const tab0 = await this.isTab0Displayed();
    const tab1 = await this.isTab1Displayed();
    const tab2 = await this.isTab2Displayed();
    const tab3 = await this.isTab3Displayed();

    return tab0 && tab1 && tab2 && tab3;
  }

  /**
   * Tap on all tabs sequentially (0, 1, 2, 3)
   */
  async tapOnAllTabsSequentially() {
    await this.tapOnTab0();
    await this.pause(500);
    
    await this.tapOnTab1();
    await this.pause(500);
    
    await this.tapOnTab2();
    await this.pause(500);
    
    await this.tapOnTab3();
    await this.pause(500);
  }

  /**
   * Complete full workflow: tap all tabs and click show button
   */
  async completeTabsAndShowButtonWorkflow() {
    await this.tapOnTab0();
    await this.pause(500);
    console.log('✅ Tapped on Tab 0');
    
    await this.tapOnTab1();
    await this.pause(500);
    console.log('✅ Tapped on Tab 1');
    
    await this.tapOnTab2();
    await this.pause(500);
    console.log('✅ Tapped on Tab 2');
    
    await this.tapOnTab3();
    await this.pause(500);
    console.log('✅ Tapped on Tab 3');
    
    await this.clickShowButton();
    await this.pause(1000);
    console.log('✅ Clicked on Show button');
  }
}
