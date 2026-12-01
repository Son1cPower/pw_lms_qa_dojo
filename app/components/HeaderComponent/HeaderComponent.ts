import { step } from '@utils/step';
import { BaseComponent } from '../BaseComponent';
import { HeaderComponentLocators } from './HeaderComponentLocators';

export class HeaderComponent extends BaseComponent {
  readonly locators = new HeaderComponentLocators(this.root);

  @step()
  async openCourses() {
    await this.locators.coursesLink.click();
  }

  @step()
  async openDashboard() {
    await this.locators.dashboardLink.click();
  }

  @step()
  async openAdmin() {
    await this.locators.adminLink.click();
  }

  @step()
  async signOut() {
    await this.locators.signOutButton.click();
  }
}
