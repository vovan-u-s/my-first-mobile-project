import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';
import { TextPage } from './pages/TextPage';
import { LinkifyPage } from './pages/LinkifyPage';

let driver: Browser;
let textPage: TextPage;
let linkifyPage: LinkifyPage;

test.describe('ApiDemos - Text Validation Tests', () => {
  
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

    textPage = new TextPage(driver);
    linkifyPage = new LinkifyPage(driver);
    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should verify text existing in Linkify page using all data from pages', async () => {
    // Navigate to Text menu using TextPage
    await textPage.navigateToText();
    await textPage.pause(1000);
    console.log('✅ Navigated to Text menu');
    
    // Navigate to Linkify submenu using TextPage
    await textPage.navigateToLinkify();
    await textPage.pause(2000);
    console.log('✅ Navigated to Linkify submenu');
    
    // Verify text elements exist on Linkify page using LinkifyPage
    const text1Exists = await linkifyPage.isText1Displayed();
    const text2Exists = await linkifyPage.isText2Displayed();
    const text3Exists = await linkifyPage.isText3Displayed();
    const text4Exists = await linkifyPage.isText4Displayed();
    
    // Assert all texts exist
    expect(text1Exists).toBe(true);
    expect(text2Exists).toBe(true);
    expect(text3Exists).toBe(true);
    expect(text4Exists).toBe(true);
    
    console.log('✅ All text elements verified to exist in Linkify page');
    console.log(`   - Text1 (io.appium.android.apis:id/text1): ${text1Exists}`);
    console.log(`   - Text2 (io.appium.android.apis:id/text2): ${text2Exists}`);
    console.log(`   - Text3 (io.appium.android.apis:id/text3): ${text3Exists}`);
    console.log(`   - Text4 (io.appium.android.apis:id/text4): ${text4Exists}`);
  });
});
