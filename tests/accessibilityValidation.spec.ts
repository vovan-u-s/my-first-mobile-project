import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';
import { AccessibilityPage } from './pages/AccessibilityPage';
import { AccessibilityServicePage } from './pages/AccessibilityServicePage';

let driver: Browser;
let accessibilityPage: AccessibilityPage;
let accessibilityServicePage: AccessibilityServicePage;

test.describe('ApiDemos - Accessibility Service Validation Tests', () => {
  
  test.beforeAll(async () => {
    const appPath = path.join(__dirname, 'app.apk');
    
    driver = await remote({
      hostname: 'localhost',
      port: 4723,
      logLevel: 'info',
      capabilities: {
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:automationName': 'UiAutomator2',
        'appium:app': appPath,
        'appium:noReset': false,
        'appium:fullReset': false,
      }
    });

    accessibilityPage = new AccessibilityPage(driver);
    accessibilityServicePage = new AccessibilityServicePage(driver);
    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should verify all steps (1-8) are visible in Accessibility Service page', async () => {
    // Navigate to Accessibility menu using AccessibilityPage
    await accessibilityPage.navigateToAccessibility();
    await accessibilityPage.pause(1000);
    console.log('✅ Navigated to Accessibility menu');
    
    // Navigate to Accessibility Service submenu using AccessibilityPage
    await accessibilityPage.navigateToAccessibilityService();
    await accessibilityPage.pause(2000);
    console.log('✅ Navigated to Accessibility Service submenu');
    
    // Verify all steps are visible using AccessibilityServicePage
    const step1Visible = await accessibilityServicePage.isStep1Visible();
    const step2Visible = await accessibilityServicePage.isStep2Visible();
    const step3Visible = await accessibilityServicePage.isStep3Visible();
    const step4Visible = await accessibilityServicePage.isStep4Visible();
    const step5Visible = await accessibilityServicePage.isStep5Visible();
    const step6Visible = await accessibilityServicePage.isStep6Visible();
    const step7Visible = await accessibilityServicePage.isStep7Visible();
    const step8Visible = await accessibilityServicePage.isStep8Visible();
    
    // Assert all steps are visible
    expect(step1Visible).toBe(true);
    expect(step2Visible).toBe(true);
    expect(step3Visible).toBe(true);
    expect(step4Visible).toBe(true);
    expect(step5Visible).toBe(true);
    expect(step6Visible).toBe(true);
    expect(step7Visible).toBe(true);
    expect(step8Visible).toBe(true);
    
    console.log('✅ All steps (1-8) verified to be visible in Accessibility Service page');
    console.log(`   - Step 1: ${step1Visible}`);
    console.log(`   - Step 2: ${step2Visible}`);
    console.log(`   - Step 3: ${step3Visible}`);
    console.log(`   - Step 4: ${step4Visible}`);
    console.log(`   - Step 5: ${step5Visible}`);
    console.log(`   - Step 6: ${step6Visible}`);
    console.log(`   - Step 7: ${step7Visible}`);
    console.log(`   - Step 8: ${step8Visible}`);
  });

  test('should verify all steps exist using single method', async () => {
    // Navigate to Accessibility Service page
    await accessibilityPage.navigateToAccessibility();
    await accessibilityPage.pause(1000);
    await accessibilityPage.navigateToAccessibilityService();
    await accessibilityPage.pause(2000);
    
    // Verify all steps using single method
    const allStepsVisible = await accessibilityServicePage.verifyAllStepsVisible();
    expect(allStepsVisible).toBe(true);
    
    console.log('✅ All steps verified using single method');
  });

  test('should get visibility status of all steps', async () => {
    // Navigate to Accessibility Service page
    await accessibilityPage.navigateToAccessibility();
    await accessibilityPage.pause(1000);
    await accessibilityPage.navigateToAccessibilityService();
    await accessibilityPage.pause(2000);
    
    // Get all steps visibility status
    const stepsVisibility = await accessibilityServicePage.getAllStepsVisibility();
    
    console.log('📋 Steps Visibility Status:');
    console.log(`   Step 1: ${stepsVisibility.step1}`);
    console.log(`   Step 2: ${stepsVisibility.step2}`);
    console.log(`   Step 3: ${stepsVisibility.step3}`);
    console.log(`   Step 4: ${stepsVisibility.step4}`);
    console.log(`   Step 5: ${stepsVisibility.step5}`);
    console.log(`   Step 6: ${stepsVisibility.step6}`);
    console.log(`   Step 7: ${stepsVisibility.step7}`);
    console.log(`   Step 8: ${stepsVisibility.step8}`);
    
    // Verify all are true
    expect(Object.values(stepsVisibility).every(visible => visible === true)).toBe(true);
    console.log('✅ All steps visibility status retrieved successfully');
  });

  test('should count visible steps and verify count is 8', async () => {
    // Navigate to Accessibility Service page
    await accessibilityPage.navigateToAccessibility();
    await accessibilityPage.pause(1000);
    await accessibilityPage.navigateToAccessibilityService();
    await accessibilityPage.pause(2000);
    
    // Count visible steps
    const visibleStepsCount = await accessibilityServicePage.countVisibleSteps();
    
    console.log(`📊 Number of visible steps: ${visibleStepsCount}`);
    expect(visibleStepsCount).toBe(8);
    console.log('✅ All 8 steps are visible');
  });

  test('should get text of individual steps using textStartsWith', async () => {
    // Navigate to Accessibility Service page
    await accessibilityPage.navigateToAccessibility();
    await accessibilityPage.pause(1000);
    await accessibilityPage.navigateToAccessibilityService();
    await accessibilityPage.pause(2000);
    
    // Get text for each step
    console.log('📋 Step Texts using textStartsWith locator:');
    
    const step1Text = await accessibilityServicePage.getStepText(1);
    console.log(`   Step 1: ${step1Text}`);
    
    const step2Text = await accessibilityServicePage.getStepText(2);
    console.log(`   Step 2: ${step2Text}`);
    
    const step3Text = await accessibilityServicePage.getStepText(3);
    console.log(`   Step 3: ${step3Text}`);
    
    const step4Text = await accessibilityServicePage.getStepText(4);
    console.log(`   Step 4: ${step4Text}`);
    
    const step5Text = await accessibilityServicePage.getStepText(5);
    console.log(`   Step 5: ${step5Text}`);
    
    const step6Text = await accessibilityServicePage.getStepText(6);
    console.log(`   Step 6: ${step6Text}`);
    
    const step7Text = await accessibilityServicePage.getStepText(7);
    console.log(`   Step 7: ${step7Text}`);
    
    const step8Text = await accessibilityServicePage.getStepText(8);
    console.log(`   Step 8: ${step8Text}`);
    
    // Verify all steps have text
    expect(step1Text).toBeTruthy();
    expect(step2Text).toBeTruthy();
    expect(step3Text).toBeTruthy();
    expect(step4Text).toBeTruthy();
    expect(step5Text).toBeTruthy();
    expect(step6Text).toBeTruthy();
    expect(step7Text).toBeTruthy();
    expect(step8Text).toBeTruthy();
    
    console.log('✅ Successfully retrieved all step texts using textStartsWith');
  });
});
