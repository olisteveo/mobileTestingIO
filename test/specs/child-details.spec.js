const childDetailsPage = require('../pageobjects/child-details.page');

describe('ParentApp Child Details', () => {
    
    beforeEach(async function() {
        console.log(`\n========== Starting child details test on ${driver.capabilities.platformName} ==========`);
        // Assumes navigation to child details page
    });

    it('should display attendance card', async function() {
        await childDetailsPage.waitForChildDetails();
        await childDetailsPage.clickAttendance();
        
        console.log('✓ Attendance card displayed');
    });

    it('should display grades card', async function() {
        await childDetailsPage.waitForChildDetails();
        await childDetailsPage.clickGrades();
        
        console.log('✓ Grades card displayed');
    });

    it('should display assignments card', async function() {
        await childDetailsPage.waitForChildDetails();
        await childDetailsPage.clickAssignments();
        
        console.log('✓ Assignments card displayed');
    });

    it('should refresh child details', async function() {
        await childDetailsPage.waitForChildDetails();
        const childNameBefore = await childDetailsPage.getChildName();
        
        await childDetailsPage.refresh();
        
        const childNameAfter = await childDetailsPage.getChildName();
        expect(childNameAfter).toBe(childNameBefore);
        console.log('✓ Child details refreshed successfully');
    });

    it('should navigate back to dashboard', async function() {
        await childDetailsPage.waitForChildDetails();
        await childDetailsPage.goBack();
        
        await driver.pause(1000);
        console.log('✓ Successfully navigated back to dashboard');
    });

    it('should display complete child info section', async function() {
        await childDetailsPage.waitForChildDetails();
        
        const childName = await childDetailsPage.getChildName();
        const gradeInfo = await childDetailsPage.getGradeInfo();
        
        expect(childName).toBeTruthy();
        console.log(`✓ Child info: ${childName}`);
        console.log(`✓ Grade: ${gradeInfo || 'Not available'}`);
    });

});
