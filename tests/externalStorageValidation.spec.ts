import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';
import { ContentPage } from './pages/ContentPage';
import { ExternalStoragePage } from './pages/ExternalStoragePage';

let driver: Browser;
let contentPage: ContentPage;
let externalStoragePage: ExternalStoragePage;

test.describe('ApiDemos - External Storage Tests', () => {
  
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

    contentPage = new ContentPage(driver);
    externalStoragePage = new ExternalStoragePage(driver);
    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should navigate and interact with External Storage buttons', async () => {
    // Step 1: Open the app (already done in beforeAll)
    
    // Step 2: Tap Content menu
    await contentPage.navigateToContent();
    console.log('✅ Tapped Content menu');
    
    // Step 3: Tap Storage menu
    await contentPage.navigateToStorage();
    console.log('✅ Tapped Storage menu');
    
    // Step 4: Tap External Storage
    await externalStoragePage.tapExternalStorage();
    console.log('✅ Tapped External Storage');
    
    // Step 5: Tap first Create and verify Delete should NOT be enabled
    await externalStoragePage.tapFirstCreateButton();
    console.log('✅ Tapped first Create button');
    
    const firstDeleteEnabled = await externalStoragePage.isFirstDeleteButtonEnabled();
    expect(firstDeleteEnabled).toBe(false);
    console.log('✅ Verified first Delete button is NOT enabled');
    
    // Step 6: Tap second Create and verify Delete should be enabled
    await externalStoragePage.tapSecondCreateButton();
    console.log('✅ Tapped second Create button');
    
    const secondDeleteEnabled = await externalStoragePage.isSecondDeleteButtonEnabled();
    expect(secondDeleteEnabled).toBe(true);
    console.log('✅ Verified second Delete button is enabled');
    
    // Step 7: Tap third Create and verify Delete should be enabled
    await externalStoragePage.tapThirdCreateButton();
    console.log('✅ Tapped third Create button');
    
    const thirdDeleteEnabled = await externalStoragePage.isThirdDeleteButtonEnabled();
    expect(thirdDeleteEnabled).toBe(true);
    console.log('✅ Verified third Delete button is enabled');
    
    console.log('🎉 External Storage workflow completed successfully!');
  });
});
