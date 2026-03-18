import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage';
import { MainPage } from '../PageObject/MainPage';

test.describe('Тесты для Topklik', () => {
  
  test('Успешная авторизация', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.login('tester@inzhenerka.tech', 'LetsTest!');
  });

  test('Переключение Скрыть столешницу работает', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const mainPage = new MainPage(page);
    const CounterStol = page.locator('button.styles_selectBlock__A3JGJ.styles_selectBlockClose__wj7Nw');

    await loginPage.goto();
    await loginPage.login('tester@inzhenerka.tech', 'LetsTest!');
    await mainPage.toggleStol();
    await expect(CounterStol).not.toBeVisible({ timeout: 10000 });
  });

  test('Переключение на П-образную столешницу', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const mainPage = new MainPage(page);

    await loginPage.goto();
    await loginPage.login('tester@inzhenerka.tech', 'LetsTest!');
    await mainPage.selectpShapedButton();
  });

  test('Сборка заказа и проверка результатов расчета', async ({ page, context }) => {
    const loginPage = new LoginPage(page);
    const mainPage = new MainPage(page);

    await loginPage.goto();
    await loginPage.login('tester@inzhenerka.tech', 'LetsTest!');
    await mainPage.selectpShapedButton();
    await mainPage.setThickness();
    await mainPage.disablePlinth();
    await mainPage.addIsland();
    await mainPage.addWater();
    await mainPage.selectColor();
    await mainPage.clickCalculate();
    
    const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    mainPage.goToCalculationButton.click(),
    ]);
      
    const url = newPage.url();
    expect(url).toContain('https://report.topklik.online/');
    await newPage.bringToFront();

    await expect(newPage.getByText('acryl:Neomarm:N-103 Gray Onix')).toBeVisible();
    await expect(newPage.getByText('П-образная')).toBeVisible();
    await expect(newPage.getByText('Проточки для стока воды').nth(0)).toBeVisible();
    await expect(newPage.getByText('416800.00 ₽')).toBeVisible();

    await newPage.pause();
  });

});
