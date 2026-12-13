import {test} from '@playwright/test'

test('IdLocator' , async({page})=>{
    await page.goto("https://www.omrbranch.com/")

    //to find the locator for email input based on css selector id(#) 
    const emailInput = page.locator("#email")

    //to find the locator for password input based on css selector id(#)
    const passwordInput = page.locator("#pass")

    //to fill the data inside the email input 
    await emailInput.fill("Karan@gmail.com")

    //to fill the data inside the password input 
    await passwordInput.fill("Karan@123")

    await page.waitForTimeout(3000) // 3000ms = 3sec
})






test('classLocator', async({page})=>{
    await page.goto("https://www.omrbranch.com/apitestingtraininginchennaiomr")

    //to find the locator for address based on css selector className(.)
    const addressInput = page.locator(".form-control.address")

    //to fill the address inside the address element 
    await addressInput.fill("32 OMR Thoraipakkam Chennai")

    await page.waitForTimeout(4000)

})

test('Xpath' , async({page})=>{
    await page.goto("https://www.omrbranch.com")

    //to find the locator for email input based on Xpath 
    const emailInput = page.locator("//input[@id = 'email']")

    //to find the locator for password input based on xpath 
    const passwordInput = page.locator("//input[@name= 'pass']")

    //to find the locator for login button based on xpath (1 of 1)
    //const btnLogin = page.locator("//button[@value = 'login']")

    //to find the locator for login button based on xpath (1 of N) using position
    const btnLogin = page.locator("(//button[@type= 'submit'])[1]")

    //to fill the data inside the email and password 
    await emailInput.fill("Karan@gmail.com")
    await passwordInput.fill("Karan@gmail.com")

    //to click the login button 
   await btnLogin.click()

   await page.waitForTimeout(4000)
})