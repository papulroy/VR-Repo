
import { test, expect } from '@playwright/test';

test('API test', async ({ page, request }) => {

    const postresponse = await request.post("api/v1/accounts/12345" , {data: {first: 'Vimal', last: 'Roy'} })
         expect(postresponse.status()).toBe(201);
         expect(postresponse.statusText()).toBe('created');

         const payload = await postresponse.json()
         expect(payload.first).toBe('Vimal');
         expect(payload.last).toBe('Roy');
         expect(payload.id).toBeDefined();
})