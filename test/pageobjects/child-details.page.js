const BasePage = require('./base.page');

class ChildDetailsPage extends BasePage {
    // iOS Selectors
    get iosChildName() { return '~childName'; }
    get iosGradeInfo() { return '~gradeInfo'; }
    get iosAttendanceCard() { return '~attendanceCard'; }
    get iosGradesCard() { return '~gradesCard'; }
    get iosAssignmentsCard() { return '~assignmentsCard'; }
    get iosBackButton() { return '~backButton'; }
    get iosRefreshButton() { return '~refreshButton'; }

    // Android Selectors
    get androidChildName() { return 'android=new UiSelector().resourceId("com.parentapp:id/childName")'; }
    get androidGradeInfo() { return 'android=new UiSelector().resourceId("com.parentapp:id/gradeInfo")'; }
    get androidAttendanceCard() { return 'android=new UiSelector().resourceId("com.parentapp:id/attendanceCard")'; }
    get androidGradesCard() { return 'android=new UiSelector().resourceId("com.parentapp:id/gradesCard")'; }
    get androidAssignmentsCard() { return 'android=new UiSelector().resourceId("com.parentapp:id/assignmentsCard")'; }
    get androidBackButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/backButton")'; }
    get androidRefreshButton() { return 'android=new UiSelector().resourceId("com.parentapp:id/refreshButton")'; }

    async waitForChildDetails() {
        console.log('Waiting for child details page to load');
        const selector = this.getPlatformSelector(this.iosChildName, this.androidChildName);
        await this.waitForElement(selector, 10000);
        await driver.pause(1000);
    }

    async getChildName() {
        const selector = this.getPlatformSelector(this.iosChildName, this.androidChildName);
        const element = await this.waitForElement(selector);
        return await element.getText();
    }

    async getGradeInfo() {
        const selector = this.getPlatformSelector(this.iosGradeInfo, this.androidGradeInfo);
        try {
            const element = await driver.$(selector);
            return await element.getText();
        } catch (e) {
            return null;
        }
    }

    async clickAttendance() {
        const selector = this.getPlatformSelector(this.iosAttendanceCard, this.androidAttendanceCard);
        await this.click(selector);
        await driver.pause(1500);
    }

    async clickGrades() {
        const selector = this.getPlatformSelector(this.iosGradesCard, this.androidGradesCard);
        await this.click(selector);
        await driver.pause(1500);
    }

    async clickAssignments() {
        const selector = this.getPlatformSelector(this.iosAssignmentsCard, this.androidAssignmentsCard);
        await this.click(selector);
        await driver.pause(1500);
    }

    async refresh() {
        const selector = this.getPlatformSelector(this.iosRefreshButton, this.androidRefreshButton);
        await this.click(selector);
        await driver.pause(2000);
    }

    async goBack() {
        const selector = this.getPlatformSelector(this.iosBackButton, this.androidBackButton);
        await this.click(selector);
        await driver.pause(1000);
    }

    async isDetailsPageVisible() {
        const selector = this.getPlatformSelector(this.iosChildName, this.androidChildName);
        try {
            const element = await this.waitForElement(selector, 5000);
            return await element.isDisplayed();
        } catch (e) {
            return false;
        }
    }
}

module.exports = new ChildDetailsPage();
