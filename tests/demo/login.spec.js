import { test } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../../pages/login';

const userData = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../../user.json'), 'utf8')
);

test('login with data from user.json', async ({ page }) => {
  const login = new LoginPage(page);
  await login.gotologinpage();
  await login.login(userData.username, userData.password);
});