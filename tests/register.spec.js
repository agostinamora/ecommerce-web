import { test, expect } from '@playwright/test';
import fs from 'fs/promises'


test.describe('Test de Registro', ()=>{
    var usuarios

    test.beforeEach('Conexion a la web', async ({ page }) => {
        await page.goto('https://ecommerce-playground.lambdatest.io/');
    })

    test('Registro', async ({ page }) => {
        var muestras =  await fs.readFile('datos.json')
        usuarios = JSON.parse(muestras)
        try{
            for(var {firstName,lastName,email, telephone, password} of usuarios){ 
            await page.getByRole('button', { name: ' My account' }).click();
            await page.getByRole('link', { name: 'Register', exact: true }).click();
            await expect.soft(page.getByLabel('breadcrumb').getByText('Register')).toBeVisible({timeout: 15000});
            await page.getByRole('textbox', { name: 'First Name*' }).fill(firstName);
            await page.getByRole('textbox', { name: 'Last Name*' }).fill(lastName);
            await page.getByRole('textbox', { name: 'E-Mail*' }).fill(email);
            await page.getByRole('textbox', { name: 'Telephone*' }).fill(telephone);
            await page.getByRole('textbox', { name: 'Password*' }).fill(password);
            await page.getByRole('textbox', { name: 'Password Confirm*' }).fill(password);
            await page.getByText('Yes', { exact: true }).click();
            await page.getByText('I have read and agree to the').click();
            await page.getByRole('button', { name: 'Continue' }).click();
            await expect.soft(page.getByRole('heading', { name: ' Your Account Has Been' })).toBeVisible({timeout: 15000});
            await page.getByRole('link', { name: 'Continue' }).click();
            await expect.soft(page.getByRole('heading', { name: 'My Account' })).toBeVisible({timeout: 15000});
            }
        }
        catch{
            console.log('Algo salió mal')
        }
    })

})