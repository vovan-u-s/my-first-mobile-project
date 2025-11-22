import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class AccessibilityServicePage extends BasePage {
  // Individual step texts using textStartsWith for better reliability
  private readonly STEP_1 = '1.';
  private readonly STEP_2 = '2.';
  private readonly STEP_3 = '3.';
  private readonly STEP_4 = '4.';
  private readonly STEP_5 = '5.';
  private readonly STEP_6 = '6.';
  private readonly STEP_7 = '7.';
  private readonly STEP_8 = '8.';

  constructor(driver: Browser) {
    super(driver);
  }

  /**
   * Verify Step 1 is visible using textStartsWith
   */
  async isStep1Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_1);
  }

  /**
   * Verify Step 2 is visible using textStartsWith
   */
  async isStep2Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_2);
  }

  /**
   * Verify Step 3 is visible using textStartsWith
   */
  async isStep3Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_3);
  }

  /**
   * Verify Step 4 is visible using textStartsWith
   */
  async isStep4Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_4);
  }

  /**
   * Verify Step 5 is visible using textStartsWith
   */
  async isStep5Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_5);
  }

  /**
   * Verify Step 6 is visible using textStartsWith
   */
  async isStep6Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_6);
  }

  /**
   * Verify Step 7 is visible using textStartsWith
   */
  async isStep7Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_7);
  }

  /**
   * Verify Step 8 is visible using textStartsWith
   */
  async isStep8Visible(): Promise<boolean> {
    return await this.isElementExistByTextStartsWith(this.STEP_8);
  }

  /**
   * Verify all steps (1-8) are visible using textContains
   */
  async verifyAllStepsVisible(): Promise<boolean> {
    const step1 = await this.isStep1Visible();
    const step2 = await this.isStep2Visible();
    const step3 = await this.isStep3Visible();
    const step4 = await this.isStep4Visible();
    const step5 = await this.isStep5Visible();
    const step6 = await this.isStep6Visible();
    const step7 = await this.isStep7Visible();
    const step8 = await this.isStep8Visible();

    return step1 && step2 && step3 && step4 && step5 && step6 && step7 && step8;
  }

  /**
   * Get visibility status of all steps
   */
  async getAllStepsVisibility(): Promise<{
    step1: boolean;
    step2: boolean;
    step3: boolean;
    step4: boolean;
    step5: boolean;
    step6: boolean;
    step7: boolean;
    step8: boolean;
  }> {
    return {
      step1: await this.isStep1Visible(),
      step2: await this.isStep2Visible(),
      step3: await this.isStep3Visible(),
      step4: await this.isStep4Visible(),
      step5: await this.isStep5Visible(),
      step6: await this.isStep6Visible(),
      step7: await this.isStep7Visible(),
      step8: await this.isStep8Visible(),
    };
  }

  /**
   * Count how many steps are visible
   */
  async countVisibleSteps(): Promise<number> {
    let count = 0;
    if (await this.isStep1Visible()) count++;
    if (await this.isStep2Visible()) count++;
    if (await this.isStep3Visible()) count++;
    if (await this.isStep4Visible()) count++;
    if (await this.isStep5Visible()) count++;
    if (await this.isStep6Visible()) count++;
    if (await this.isStep7Visible()) count++;
    if (await this.isStep8Visible()) count++;
    return count;
  }

  /**
   * Get text of a specific step using textStartsWith
   */
  async getStepText(stepNumber: number): Promise<string> {
    return await this.getTextByTextContains(`${stepNumber}.`);
  }
}
