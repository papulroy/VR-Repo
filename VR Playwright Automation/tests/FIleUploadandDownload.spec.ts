import {test, expect} from "@playwright/test"

test.only('Upload a single file', async ({page}) =>{

    await page.goto('https://practice.expandtesting.com/upload')
    const fileChoosePromise = await page.waitForEvent('filechooser')
    await page.getByTestId('file-upload').click()
    const fileChooser = await fileChoosePromise
    const filePath = 'test-data/THIS IS VR TEST - TEXT document - Copy.txt'
    await fileChooser.setFiles(filePath)
    })

test.only('Upload a single file - type 2', async ({page}) =>{

    await page.goto('https://practice.expandtesting.com/upload')
    const fileInput = await page.getByTestId('file-input')
    const filePath = 'test-data/THIS IS VR TEST - TEXT document - Copy.txt'
    await fileInput.click() 
    fileInput.setInputFiles(filePath)
    await expect(fileInput).toHaveValue('/VR TEST/')
    const upload = page.getByTestId('file-submit')
    await upload.click()
    expect(upload).toContainText('File uploaded')
})


test.only('Upload multiple files', async ({page}) =>{

    await page.goto('https://practice.rcvacademy.com/file-upload')
    const fileInput = await page.locator('#multi-file-input')
    const filePath = ['test-data/THIS IS VR TEST - TEXT document - Copy.txt', 'test-data/Banner - 1920X240.jpg']
    await fileInput.setInputFiles(filePath)
    await expect(fileInput).toHaveValue('/VR TEST/')
    const upload = page.getByTestId('#multi-upload.btn')
    await upload.click()
    expect(upload).toContainText('Files uploaded')


})

test.only('Upload file using drag and drop', async ({page}) =>{

    await page.goto('https://practice.rcvacademy.com/file-upload')
    const uploadZone = await page.locator('#upload-zone')
    const filePath = 'test-data/Banner - 1920X240.jpg'
    //locator.drop({files: path of the file})
    uploadZone.drop({files: filePath})
    const uploadedFile = page.locator('.file-item')
    expect(uploadedFile).toContainText('Banner')
})
