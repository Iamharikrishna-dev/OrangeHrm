import { test } from '@playwright/test';
import LoginPage from '../PageObject/LoginPage';

test('Login Test', async ({ page }) => {
  const login = new LoginPage(page);

  await login.navigate('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.waitForLoadState('networkidle');
  await login.login('Admin', 'admin123');
});
