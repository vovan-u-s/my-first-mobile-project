import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';
import { AnimationPage } from './pages/AnimationPage';
import { HideShowAnimationsPage } from './pages/HideShowAnimationsPage';

let driver: Browser;
let animationPage: AnimationPage;
let hideShowAnimationsPage: HideShowAnimationsPage;

test.describe('ApiDemos - Animation Hide-Show Tests', () => {
  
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

    animationPage = new AnimationPage(driver);
    hideShowAnimationsPage = new HideShowAnimationsPage(driver);
    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should tap all tabs and click show button', async () => {
    // Navigate to Animation menu
    await animationPage.navigateToAnimation();
    // await animationPage.pause(1000);
    
    // Navigate to Hide-Show Animations submenu
    await animationPage.navigateToHideShowAnimations();
    // await animationPage.pause(2000);
    
    // Tap on Tab 0
    await hideShowAnimationsPage.tapOnTab0();
    // await hideShowAnimationsPage.pause(500);
    
    // Tap on Tab 1
    await hideShowAnimationsPage.tapOnTab1();
    // await hideShowAnimationsPage.pause(500);
    
    // Tap on Tab 2
    await hideShowAnimationsPage.tapOnTab2();
    // await hideShowAnimationsPage.pause(500);
    
    // Tap on Tab 3
    await hideShowAnimationsPage.tapOnTab3();
    // await hideShowAnimationsPage.pause(500);
    
    // Click on Show button
    await hideShowAnimationsPage.clickShowButton();
    // await hideShowAnimationsPage.pause(1000);
    
    console.log('✅ Workflow completed: All tabs tapped and Show button clicked');
  });
});
