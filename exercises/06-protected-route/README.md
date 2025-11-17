# Exercise 6: Protected API Route

## Objective
Protect an API route by verifying the JWT token before allowing access. Only authenticated users with valid tokens should be able to access protected endpoints.

## What You'll Learn
- How to extract tokens from request headers
- How to verify JWT tokens
- How to handle authentication errors
- Difference between 401 Unauthorized and 403 Forbidden

## Task
Complete the protected route in `starter/app/api/protected/route.js`:

1. Extract the token from the Authorization header
2. Verify the token using `jwt.verify()`
3. If valid, return success with user data from the token
4. If invalid or missing, return 401 Unauthorized

## Requirements
- Extract token from `Authorization: Bearer TOKEN` header format
- Use `jwt.verify()` to validate the token
- Use try-catch to handle verification errors
- Return appropriate status codes (200 for success, 401 for auth errors)
- Include decoded user data in successful response

## Hints
- Get authorization header: `request.headers.get('authorization')`
- Extract token: `authorization?.split(' ')[1]` (removes "Bearer " prefix)
- Verify token: `jwt.verify(token, process.env.JWT_SECRET)`
- jwt.verify() throws an error if token is invalid or expired

## Testing Your Solution

### Step 1: Get a valid token
First, get a token from the login endpoint:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Copy the token from the response.

### Step 2: Test protected route without token (should fail)
```bash
curl http://localhost:3000/api/protected
```

Expected: 401 Unauthorized

### Step 3: Test protected route with token (should succeed)
```bash
curl http://localhost:3000/api/protected \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

Replace `YOUR_TOKEN_HERE` with the actual token from Step 1.

### Using Postman:
1. **Without token:**
   - Method: GET
   - URL: `http://localhost:3000/api/protected`
   - Result: Should get 401 error

2. **With token:**
   - Method: GET
   - URL: `http://localhost:3000/api/protected`
   - Headers:
     - Key: `Authorization`
     - Value: `Bearer YOUR_TOKEN_HERE`
   - Result: Should get success response with user data

## Expected Outputs

### Without token or with invalid token:
```json
{
  "error": "No token provided"
}
```
Status Code: 401 Unauthorized

### With valid token:
```json
{
  "message": "Access granted",
  "user": {
    "userId": "123456",
    "email": "test@example.com",
    "iat": 1709561678,
    "exp": 1710166478
  }
}
```
Status Code: 200 OK

## Time Estimate
10 minutes

## Common Errors
- **"No token provided"**: You forgot to include the Authorization header
- **"Invalid token"**: Token is malformed, expired, or signed with different secret
- **"jwt must be provided"**: Token extraction failed (check the split logic)
- **"jwt malformed"**: Token format is incorrect (should be xxx.yyy.zzz)

## Extension Challenge (Optional)
- Add role-based authorization (check if user is admin)
- Create a middleware function to reuse this logic
- Add token blacklisting for logout functionality
