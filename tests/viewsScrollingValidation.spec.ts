import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';
import { ViewsPage } from './pages/ViewsPage';

let driver: Browser;
let viewsPage: ViewsPage;

test.describe('ApiDemos - Views Scrolling Tests', () => {
  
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

    viewsPage = new ViewsPage(driver);
    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should scroll to bottom, validate WebView, scroll to top and validate Animation', async () => {
    // Tap Views menu
    await viewsPage.navigateToViews();
    console.log('✅ Tapped Views menu');
    
    // Scroll to bottom to find WebView
    const webViewLocator = 'android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("WebView"))';
    const webViewElement = await driver.$(webViewLocator);
    await webViewElement.waitForDisplayed({ timeout: 5000 });
    
    // Verify WebView text
    const webViewText = await webViewElement.getText();
    console.log(`📝 Retrieved text from bottom element: "${webViewText}"`);
    expect(webViewText).toBe('WebView');
    console.log('✅ Scrolled to bottom and validated "WebView"');
    
    // Scroll back to top to find Animation
    const animationLocator = 'android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("Animation"))';
    const animationElement = await driver.$(animationLocator);
    await animationElement.waitForDisplayed({ timeout: 5000 });
    
    // Verify Animation text
    const animationText = await animationElement.getText();
    console.log(`📝 Retrieved text from top element: "${animationText}"`);
    expect(animationText).toBe('Animation');
    console.log('✅ Scrolled to top and validated "Animation"');
  });
});
