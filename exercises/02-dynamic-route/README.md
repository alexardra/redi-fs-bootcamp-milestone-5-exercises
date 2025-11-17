# Exercise 2: Dynamic User API Route

## Objective
Create a dynamic API route that retrieves user information based on a user ID parameter from the URL.

## What You'll Learn
- How to create dynamic API routes in Next.js
- How to access URL parameters in API routes
- How to return JSON responses

## Task
Complete the API route in `starter/app/api/users/[id]/route.js`:

1. Export a `GET` function to handle GET requests
2. Extract the `id` parameter from the `params` object
3. Return a JSON response containing the user ID

## Requirements
- The function must be exported and named `GET`
- Must be an `async` function
- Use `NextResponse.json()` to return the response
- Access the dynamic parameter via `params.id`

## Hints
- Function signature: `export async function GET(request, { params }) { ... }`
- The `params` object contains all dynamic route parameters
- For the route `[id]`, access it with `params.id`
- Return example: `NextResponse.json({ userId: params.id })`

## Testing Your Solution
Open your browser or use curl:

```bash
# Browser
http://localhost:3000/api/users/123

# Or use curl
curl http://localhost:3000/api/users/123
```

## Expected Output
```json
{
  "userId": "123"
}
```

Try different IDs:
- `/api/users/456` should return `{ "userId": "456" }`
- `/api/users/abc` should return `{ "userId": "abc" }`

## Time Estimate
5-10 minutes

## Extension Challenge (Optional)
- Return a mock user object with name and email instead of just the ID
- Add validation to check if the ID is a valid format
