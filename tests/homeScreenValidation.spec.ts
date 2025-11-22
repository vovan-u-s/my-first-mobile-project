import { test, expect } from '@playwright/test';
import { remote, Browser } from 'webdriverio';
import * as path from 'path';

let driver: Browser;

test.describe('Home Screen - API Demos App Info Tests', () => {
  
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

    console.log('✅ App launched successfully!');
  });

  test.afterAll(async () => {
    if (driver) {
      await driver.deleteSession();
      console.log('✅ Test session closed!');
    }
  });

  test('should swipe navigation bar and tap and hold API Demos app to validate App info', async () => {
    // Press home button to go to home screen
    await driver.execute('mobile: pressKey', { keycode: 3 });
    await driver.pause(2000);
    console.log('✅ Navigated to home screen');
    
    // Find navigation bar background element
    const navBarElement = await driver.$('android=new UiSelector().resourceId("android:id/navigationBarBackground")');
    
    if (await navBarElement.isDisplayed()) {
      // Get element location and size for swipe gestures
      const navBarLocation = await navBarElement.getLocation();
      const navBarSize = await navBarElement.getSize();
      
      const centerX = navBarLocation.x + navBarSize.width / 2;
      const centerY = navBarLocation.y + navBarSize.height / 2;
      
      // Swipe down (push down)
      await driver.performActions([{
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: centerX, y: centerY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration: 500 },
          { type: 'pointerMove', duration: 500, x: centerX, y: centerY + 200 },
          { type: 'pointerUp', button: 0 }
        ]
      }]);
      console.log('✅ Pushed down navigation bar');
      
      await driver.pause(1000);
      
      // Swipe up (pull up)
      await driver.performActions([{
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: centerX, y: centerY + 200 },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration: 500 },
          { type: 'pointerMove', duration: 500, x: centerX, y: centerY },
          { type: 'pointerUp', button: 0 }
        ]
      }]);
      console.log('✅ Pulled up navigation bar');
      
      await driver.pause(1000);
    }
    
    // Find and tap & hold API Demos app
    const apiDemosApp = await driver.$('android=new UiSelector().text("API Demos")');
    await apiDemosApp.waitForDisplayed({ timeout: 10000 });
    
    // Get element location for long press
    const appLocation = await apiDemosApp.getLocation();
    const appSize = await apiDemosApp.getSize();
    const appCenterX = appLocation.x + appSize.width / 2;
    const appCenterY = appLocation.y + appSize.height / 2;
    
    // Perform long press (tap and hold)
    await driver.performActions([{
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        { type: 'pointerMove', duration: 0, x: appCenterX, y: appCenterY },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 1000 },
        { type: 'pointerUp', button: 0 }
      ]
    }]);
    console.log('✅ Tapped and held API Demos app');
    
    await driver.pause(1000);
    
    // Validate "App info" is visible
    const appInfoElement = await driver.$('android=new UiSelector().text("App info")');
    await appInfoElement.waitForDisplayed({ timeout: 10000 });
    const isAppInfoVisible = await appInfoElement.isDisplayed();
    
    expect(isAppInfoVisible).toBe(true);
    console.log('✅ Validated "App info" is visible');
  });
});
