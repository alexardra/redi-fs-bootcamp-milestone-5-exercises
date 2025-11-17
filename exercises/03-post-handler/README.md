# Exercise 3: POST Request Handler

## Objective
Create an API route that handles POST requests to create a new tweet.

## What You'll Learn
- How to handle different HTTP methods in Next.js API routes
- How to parse JSON request bodies
- How to return appropriate HTTP status codes

## Task
Complete the API route in `starter/app/api/tweets/route.js`:

1. Export a `POST` function to handle POST requests
2. Parse the request body using `request.json()`
3. Return the received tweet data with a 201 (Created) status code

## Requirements
- Function must be exported and named `POST`
- Must be an `async` function
- Use `await request.json()` to parse the body
- Return status code 201 for successful creation
- Include the received data in the response

## Hints
- Function signature: `export async function POST(request) { ... }`
- Parse body: `const body = await request.json();`
- Return with status: `NextResponse.json(data, { status: 201 })`
- Don't forget to await the `.json()` call!

## Testing Your Solution

### Using curl:
```bash
curl -X POST http://localhost:3000/api/tweets \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello World","userId":"123"}'
```

### Using Postman or Thunder Client:
- Method: POST
- URL: `http://localhost:3000/api/tweets`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "text": "My first tweet!",
  "userId": "123"
}
```

## Expected Output
```json
{
  "message": "Tweet created successfully",
  "tweet": {
    "text": "My first tweet!",
    "userId": "123"
  }
}
```

Status Code: 201 Created

## Time Estimate
5-10 minutes

## Extension Challenge (Optional)
- Add validation to ensure `text` is not empty
- Return a 400 status code if validation fails
- Add a timestamp to the response
