import { test, expect } from '@playwright/test';

test.describe('Test de Registro', ()=>{

    test.beforeEach('Conexion a la web', async ({ page }) => {
        await page.goto('https://ecommerce-playground.lambdatest.io/');
    })

    test('Buscar productos a través del menú hamburguesa', async ({ page }) => {
        try{
            await page.getByRole('button', { name: 'Shop by Category' }).click();
            await page.getByRole('link', { name: 'Cameras', exact: true }).click();
            await expect.soft(page.getByRole('heading', { name: 'Cameras' })).toBeVisible({timeout: 15000});  
            await page.getByRole('link', { name: 'HTC Touch HD HTC Touch HD HTC' }).click();
            await expect(page.locator('span.badge').filter({ hasText: /out of stock/i })).toBeVisible();
            await page.getByLabel('breadcrumb').getByRole('link', { name: 'Cameras' }).click();
            await expect.soft(page.getByRole('heading', { name: 'Cameras' })).toBeVisible({timeout: 15000});
        }
        catch{
            console.log('Algo salió mal')
        }
    })

})