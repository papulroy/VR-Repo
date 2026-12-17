
import {test ,expect, request} from "@playwright/test"

// test.beforeAll("Before all test",async ({}) => {
//     const response = await request.newContext({
//         baseURL: "https://api.example.com",
//         extraHTTPHeaders: {
//             Accept: 'application/json',
//             "Content-Type": "application/json"
//         }
//     })
//     })

test('API test', async ({page, request}) =>{

    const response = await request.get("/api/v1/accounts/9898",{
        headers: {
            Accept: "application/json"
        }
    });
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    const payload =await  response.json()
    expect(Array.isArray(payload)).toBeTruthy()
    expect(payload).toHaveLength(10);

    const firstElement = payload[0]
    expect(firstElement.id).toBe(1);
    expect(firstElement.name).toBe('Vimal');
    expect(firstElement.email).toContain('@');
    expect(firstElement.address).toBeDefined();
    expect(firstElement.address.city).toBe('New York');
    
    for(const data of payload){
    expect(data.id).toBeDefined();
    expect(data.name).toBeDefined();
    expect(data.email).toBeDefined();
    expect(data.address).toBeDefined();
    expect(data.address.city).toBeDefined();
    }
    //data type validation
    expect(typeof firstElement.id).toBe('number');
    expect(typeof firstElement.name).toBe('string');

    //empty validation
    expect(firstElement.id).not.toBe('');  
    expect(firstElement.name).not.toBe('');

    // for(const data of payload){
    // expect(data.id).not.toBe('');
    // expect(data.name).not.toBe('');

   

})