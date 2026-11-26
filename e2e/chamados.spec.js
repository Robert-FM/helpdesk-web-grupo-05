const {test,expect}=require('@playwright/test');
test('G5 indicadores iniciais',async({page})=>{await page.goto('/');await expect(page.locator('#total')).toHaveText('3');await expect(page.locator('#abertos')).toHaveText('2');await expect(page.locator('#resolvidos')).toHaveText('1');await expect(page.locator('#alta')).toHaveText('1');});
