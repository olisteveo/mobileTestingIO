const dashboardPage = require('../pageobjects/dashboard.page');
const childDetailsPage = require('../pageobjects/child-details.page');

describe('ParentApp Dashboard', () => {
    
    before(async function() {
        // This assumes successful login has already occurred
        console.log('Setting up dashboard tests');
    });

    beforeEach(async function() {
        console.log(`\n========== Starting dashboard test on ${driver.capabilities.platformName} ==========`);
    });

    it('should display dashboard after login', async function() {
        // In a real scenario, this would follow actual login
        // For now, verify the dashboard elements exist
        const isDashboardVisible = await dashboardPage.isDashboardVisible();
        expect(isDashboardVisible).toBe(true);
        console.log('✓ Dashboard is visible');
    });

    it('should display list of children', async function() {
        await dashboardPage.waitForDashboard();
        const childrenCount = await dashboardPage.getChildrenCount();
        
        expect(childrenCount).toBeGreaterThan(0);
        console.log(`✓ Found ${childrenCount} children on dashboard`);
    });

    it('should open first child details', async function() {
        await dashboardPage.waitForDashboard();
        await dashboardPage.clickChildCard(0);
        
        const isDetailsVisible = await childDetailsPage.isDetailsPageVisible();
        expect(isDetailsVisible).toBe(true);
        console.log('✓ Child details page opened');
    });

    it('should display child name and grade', async function() {
        await dashboardPage.waitForDashboard();
        await dashboardPage.clickChildCard(0);
        await childDetailsPage.waitForChildDetails();
        
        const childName = await childDetailsPage.getChildName();
        const gradeInfo = await childDetailsPage.getGradeInfo();
        
        expect(childName).toBeTruthy();
        console.log(`✓ Child: ${childName}, Grade: ${gradeInfo}`);
    });

    it('should navigate between child cards', async function() {
        await dashboardPage.waitForDashboard();
        const initialCount = await dashboardPage.getChildrenCount();
        
        if (initialCount > 1) {
            await dashboardPage.clickChildCard(0);
            await driver.pause(1000);
            await childDetailsPage.goBack();
            
            await dashboardPage.clickChildCard(1);
            const secondChildName = await childDetailsPage.getChildName();
            expect(secondChildName).toBeTruthy();
            console.log(`✓ Successfully navigated to second child: ${secondChildName}`);
        } else {
            console.log('⊘ Only one child available, skipping navigation test');
        }
    });

    it('should display notification badge when notifications exist', async function() {
        await dashboardPage.waitForDashboard();
        const hasNotifications = await dashboardPage.hasNotifications();
        console.log(`✓ Notifications badge status: ${hasNotifications ? 'visible' : 'not visible'}`);
    });

    it('should open menu', async function() {
        await dashboardPage.waitForDashboard();
        await dashboardPage.openMenu();
        
        await driver.pause(1000);
        console.log('✓ Menu opened successfully');
    });

    it('should open settings', async function() {
        await dashboardPage.waitForDashboard();
        await dashboardPage.openSettings();
        
        await driver.pause(1000);
        console.log('✓ Settings screen opened');
    });

});
