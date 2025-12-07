describe('Wikipedia Mobile Web Testing', () => {
    
    it('should load Wikipedia home page', async function() {
        await browser.url('https://en.wikipedia.org');
        await browser.pause(1000);
        const title = await browser.getTitle();
        console.log(`Page title: ${title}`);
        expect(title).toContain('Wikipedia');
    });

    it('should search for a term', async function() {
        await browser.url('https://en.wikipedia.org');
        const searchBox = await browser.$('input[name="search"]');
        await searchBox.waitForDisplayed({ timeout: 5000 });
        await searchBox.click();
        await searchBox.setValue('WebDriver');
        await browser.pause(500);
        const suggestions = await browser.$$('.suggestion-item');
        console.log(`Found ${suggestions.length} suggestions`);
        expect(suggestions.length).toBeGreaterThan(0);
    });

    it('should verify responsive mobile layout', async function() {
        await browser.url('https://en.wikipedia.org');
        const viewport = await browser.getWindowSize();
        console.log(`Viewport: ${viewport.width}x${viewport.height}`);
        expect(viewport.width).toBeLessThan(1000); // Mobile width
    });

    it('should navigate to article', async function() {
        await browser.url('https://en.wikipedia.org/wiki/Automation');
        await browser.pause(1000);
        const heading = await browser.$('h1');
        const text = await heading.getText();
        console.log(`Article title: ${text}`);
        expect(text).toContain('Automation');
    });

});
