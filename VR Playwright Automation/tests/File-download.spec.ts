import {test, expect} from '@playwright/test';
import {existsSync} from 'fs';

test('Download a file using promise all', async ({page}, testInfo) => {
    await page.goto('https://practice.rcvacademy.com/file-download')
    const downloadButton = await page.locator('#download-btn')
    const [download] = await Promise.all([
                       await page.waitForEvent('download'),
                       await downloadButton.click()
    ])
     const filename = download.suggestedFilename()
     expect(download.failure()).toBeNull()
     const filePath = testInfo.outputPath(`test-data/${filename}`)
     await download.saveAs(filePath)
     expect(existsSync(filePath)).toBe(true)
   
})
test('Download a file using promise', async ({page}, testInfo) => {
    await page.goto('https://practice.rcvacademy.com/file-download')
    const downloadButton = await page.locator('#download-btn')
    const downloadPromise = await page.waitForEvent('download')
    await downloadButton.click()
    const download = await downloadPromise
    const filename = download.suggestedFilename()
    expect(download.failure()).toBeNull()
    const filepath = testInfo.outputPath(`test-data/${filename}`)
    await download.saveAs(filepath)
    expect(existsSync(filepath)).toBe(true)

})