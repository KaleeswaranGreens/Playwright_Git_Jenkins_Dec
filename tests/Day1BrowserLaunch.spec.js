import {test} from '@playwright/test'

test('browserLaunch' , async({page})=>{
    await page.goto("https://www.facebook.com/")
})

