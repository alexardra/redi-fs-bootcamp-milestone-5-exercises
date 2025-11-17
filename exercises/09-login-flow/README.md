# Exercise 9: Complete Login Flow (Homework)

## Objective
Build a complete login API endpoint that validates credentials, compares hashed passwords, and returns a JWT token.

## What You'll Learn
- How to implement a full authentication flow
- Combining bcrypt password verification with JWT generation
- Proper error handling for authentication
- Security best practices for login endpoints

## Task
Complete the login route in `starter/app/api/auth/login/route.js`:

1. Extract email and password from the request body
2. Find the user in the database by email (mock data provided for testing)
3. Compare the provided password with the stored hash using `bcrypt.compare()`
4. If valid, generate and return a JWT token
5. If invalid, return 401 Unauthorized with appropriate error message

## Requirements
- Parse the request body to get email and password
- Use `bcrypt.compare()` to verify the password
- Use `jwt.sign()` to create a token (7 day expiration)
- Return appropriate status codes:
  - 200: Successful login
  - 400: Missing email or password
  - 401: Invalid credentials
- Don't reveal whether email or password was wrong (security!)

## Hints
- Compare password: `const isValid = await bcrypt.compare(plainPassword, hashedPassword);`
- Always use the same error message for invalid email OR password
- Never return the password (even hashed) in the response
- Set appropriate token expiration

## Setup
For this exercise, we'll use mock user data instead of a real database. In a real application, you would query MongoDB.

## Testing Your Solution

### 1. Valid credentials (should succeed):
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

Expected: 200 OK with token

### 2. Invalid password (should fail):
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"wrongpassword"}'
```

Expected: 401 Unauthorized

### 3. Non-existent email (should fail):
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"notfound@example.com","password":"password123"}'
```

Expected: 401 Unauthorized

### 4. Missing fields (should fail):
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

Expected: 400 Bad Request

## Expected Outputs

### Success (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "123",
    "email": "test@example.com"
  }
}
```

### Invalid credentials (401):
```json
{
  "error": "Invalid email or password"
}
```

Note: Same message for wrong email OR wrong password (security best practice)

### Missing fields (400):
```json
{
  "error": "Email and password are required"
}
```

## Time Estimate
20 minutes

## Security Considerations

**DO:**
- Use generic error messages ("Invalid email or password")
- Hash passwords with bcrypt
- Use strong JWT secrets
- Validate input data
- Use HTTPS in production

**DON'T:**
- Reveal which field was wrong ("Email not found" vs "Wrong password")
- Return passwords in responses
- Use weak hashing algorithms
- Skip validation
- Log passwords (even in development)

## Extension Challenge (Optional)
- Add rate limiting (max 5 attempts per minute)
- Add account lockout after failed attempts
- Store token in httpOnly cookie instead of response body
- Add refresh token implementation
- Log all login attempts for security audit
