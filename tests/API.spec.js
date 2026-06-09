import {test, expect} from '@playwright/test';

// API GET

test('API Tests GET', async ({request}) => {
const response = await request.get('https://api.restful-api.dev/objects');
console.log(await response.json());
expect(response.status()).toBe(200);
});

// API POST

test('API Tests POST', async ({request}) => {
const response = await request.post('https://api.restful-api.dev/objects',
{
    headers: {"Content-Type": "application/json"},
    data: {"name": "Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}
}
);
console.log(await response.json());
expect(response.status()).toBe(200);
});

// API PUT

test('API Tests PUT', async ({request}) => {
const response = await request.put('https://api.restful-api.dev/objects/ff8081819d82fab6019e8801da9f2d51',
{
    headers: {"Content-Type": "application/json"},
    data: {"name": "Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}
}
);
console.log(await response.json());
expect(response.status()).toBe(200);
});

// API PATCH

test('API Tests PATCH', async ({request}) => {
const response = await request.patch('https://api.restful-api.dev/objects/ff8081819d82fab6019e8801da9f2d51',
{
    headers: {"Content-Type": "application/json"},
    data: {"name": "Apple MacBook Pro 16 (Updated Name)"
}
})
console.log(await response.json())
//expect(response.status()).toBe(200)
console.log(response.status())
});

// API DELETE

test('API Tests DELETE', async ({request}) => {
const response = await request.delete('https://api.restful-api.dev/objects/ff8081819d82fab6019e8801da9f2d51');
console.log(await response.json())
expect(response.status()).toBe(200)
console.log(response.status())
});

