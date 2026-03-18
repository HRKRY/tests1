import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';

export class MainPage {
  readonly page: Page;
  readonly hideStolToggle: Locator;
  readonly countertop: Locator;
  readonly showStol: Locator;
  readonly pShapedButton: Locator;
  readonly unselectedPlinth2: Locator;
  readonly unselectedPlinth3: Locator;
  readonly islandYes2: Locator;
  readonly thicknessSelector: Locator;
  readonly selectFour: Locator;
  readonly selectedFour: Locator;
  readonly plinthToggle: Locator;
  readonly addIslandButton: Locator;
  readonly addWaterButton: Locator;
  readonly waterYes: Locator;
  readonly colorSelector: Locator;
  readonly colorGrayOnix: Locator;
  readonly calculateButton: Locator;
  readonly goToCalculationButton: Locator;
  readonly colorYes: Locator;
  readonly pShapeh4: Locator;
  readonly inputRight: Locator;
  readonly inputLeft: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hideStolToggle = page.locator('text="Скрыть столешницу"');
    this.countertop = page.locator('[data-testid="size-control"]').first();
    this.showStol = page.getByText('Показать столешницу');
    this.pShapedButton = page.getByTestId('countertop-type-u');
    this.unselectedPlinth2 = page.getByAltText('plus-green');
    this.unselectedPlinth3 = page.getByText('С бортиком')
    this.thicknessSelector = page.locator('button.styles_selectBlock__A3JGJ.styles_selectBlockClose__wj7Nw').nth(0);
    this.selectedFour = page.getByText('4см')
    this.selectFour =  page.locator('div.styles_option__wjG5E');
    this.plinthToggle = page.locator('button.pm14.style_topButton__gHKFT.style_green__rNKwd');
    this.addIslandButton = page.locator('div.style_productItem__jkBaY:has(h4:text("Остров"))');
    this.addWaterButton = page.locator('div.style_optionsItem__mB2jK:has(h4:text("Проточки для стока воды"))');
    this.colorSelector = page.locator('div[style*="Neomarm_N_103_Gray_Onix"]');
    this.colorGrayOnix = page.locator('text="N-103 Gray Onix", [data-color="N-103"]');
    this.calculateButton = page.getByTestId('calc-button');
    this.goToCalculationButton = page.getByTestId('open-report-button');
    this.pShapeh4 = page.getByText('П-образная столешница');
    this.inputRight = page.locator('input.inputDigital.styles_input__xzZ4P').nth(2);
    this.inputLeft = page.locator('input.inputDigital.styles_input__xzZ4P').nth(1);
    this.islandYes2 = page.locator('h4:text("Остров")').nth(1);
    this.waterYes = page.getByTestId('order-list').getByText('Проточки для стока воды');
    this.colorYes = page.getByTestId('order-list').getByText('Материал: Акрил Neomarm N-103 Gray Onix');
  }

  async toggleStol() {
    await this.hideStolToggle.click();
    await expect(this.showStol).toBeVisible();
  }

  async selectpShapedButton() {
    await this.pShapedButton.click();
    await expect(this.pShapeh4).toBeVisible();
    await expect(this.inputRight).toHaveValue('150');
    await expect(this.inputLeft).toHaveValue('150');

  }
  
async setThickness() {
    await this.thicknessSelector.click();
    await this.selectFour.click();
    await expect(this.selectedFour).toBeVisible();
  }

  async disablePlinth() {
      await this.plinthToggle.click();
      await expect(this.unselectedPlinth2).toBeVisible();
      await expect(this.unselectedPlinth3).not.toBeVisible();
      
  }

  async addIsland() {
    await this.addIslandButton.click();
    await expect(this.islandYes2).toBeVisible();
  }

  async addWater() {
    await this.addWaterButton.click();
    await expect(this.waterYes).toBeVisible();
  }

  async selectColor() {
    await this.colorSelector.click();
    await expect(this.colorYes).toBeVisible();
  }

  async clickCalculate() {
    await this.calculateButton.click();
  }

  async goToCalculationResults() {
    await this.goToCalculationButton.click();
  }

}
