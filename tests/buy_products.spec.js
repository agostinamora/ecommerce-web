import { test, expect } from '@playwright/test';
import { time } from 'node:console';

test.describe('Test de Usuarios', ()=>{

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

    test('Buscar productos a través del search bar', async ({ page }) => {
        try{
            await page.getByRole('button', { name: 'All Categories' }).click();
            await page.getByRole('link', { name: 'Phones & PDAs' }).click();
            await page.getByRole('textbox', { name: 'Search For Products' }).click();
            await page.getByRole('textbox', { name: 'Search For Products' }).fill('Apple');
            await page.getByRole('button', { name: 'Search' }).click();
            await expect.soft(page.getByRole('heading', { name: 'Search - Apple' })).toBeVisible({timeout: 15000});
            await page.mouse.wheel(0, 500);
            await page.locator('#mz-product-grid-image-34-212469').click();
            await expect.soft(page.getByRole('heading', { name: 'iPod Shuffle' })).toBeVisible({timeout: 15000});
            await page.mouse.wheel(0, 500);
            await page.locator('#form-review').getByText('5', { exact: true }).click();
            await page.getByRole('textbox', { name: 'Your Name' }).fill('Jeremias');
            await page.getByRole('textbox', { name: 'Your Review' }).fill('me gusta mucho esta computadora');
            await page.getByRole('button', { name: 'Write Review' }).click();
            await expect.soft(page.getByText('Thank you for your review.')).toBeVisible({timeout: 15000});
        }catch{
            console.log('Algo salió mal')
        }
    })
})