import { Page } from '@playwright/test';



export class LoginPage {

    constructor(private readonly page: Page) {
    }

    async login(firstName: string, lastName: string) {
        await this.page.goto('https://example.com');
        await this.page.locator("input[name='FirstName']").fill(firstName);
        await this.page.locator("input[name='LastName']").fill(lastName);
    }

    async fillUsername(username: string, password: string) {

    await this.page.locator("input[name='username']").fill(username);
    await this.page.locator("input[name='password']").fill(password);

    }

    async submit() {
        await this.page.locator("button[type='submit']").click();
    }


}
