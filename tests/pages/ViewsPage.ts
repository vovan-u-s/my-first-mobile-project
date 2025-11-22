import { Browser } from 'webdriverio';
import { BasePage } from './BasePage';

export class ViewsPage extends BasePage {
    // Locators
    private readonly VIEWS_MENU = 'Views';
    private readonly WEBVIEW_TEXT = 'WebView';
    private readonly ANIMATION_TEXT = 'Animation';

    constructor(driver: Browser) {
        super(driver);
    }

    /**
     * Navigate to Views menu
     */
    async navigateToViews() {
        await this.clickByText(this.VIEWS_MENU);
    }

    /**
     * Swipe by coordinates
     */
    async swipeByCoordinates(
        startX: number,
        startY: number,
        endX: number,
        endY: number
    ) {
        await this.driver.performActions([
            {
                type: "pointer",
                id: "finger1",
                parameters: { pointerType: "touch" },
                actions: [
                    { type: "pointerMove", duration: 0, x: startX, y: startY },
                    { type: "pointerDown", button: 0 },
                    { type: "pause", duration: 500 },
                    { type: "pointerMove", duration: 500, x: endX, y: endY },
                    { type: "pointerUp", button: 0 },
                ],
            },
        ]);
        await this.driver.releaseActions();
    }

    /**
     * Verify WebView is visible
     */
    async isWebViewVisible(): Promise<boolean> {
        return await this.isElementExistByText(this.WEBVIEW_TEXT);
    }

    /**
     * Verify Animation is visible
     */
    async isAnimationVisible(): Promise<boolean> {
        return await this.isElementExistByText(this.ANIMATION_TEXT);
    }
}
