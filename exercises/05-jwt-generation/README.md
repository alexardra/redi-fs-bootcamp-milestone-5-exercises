# Exercise 5: JWT Token Generation

## Objective
Generate a JWT (JSON Web Token) after successful user login to enable stateless authentication.

## What You'll Learn
- What JWT tokens are and why they're useful
- How to create JWT tokens with jsonwebtoken
- How to structure token payloads
- Token expiration and security

## Task
Complete the login route in `starter/app/api/auth/login/route.js`:

1. Import jsonwebtoken
2. Create a JWT token with user data (userId, email)
3. Set the token to expire in 7 days
4. Return the token in the response

## Requirements
- Import jwt: `import jwt from 'jsonwebtoken';`
- Include userId and email in the token payload
- Set expiration to 7 days: `{ expiresIn: '7d' }`
- Use the JWT_SECRET from environment variables
- The secret must be loaded from `process.env.JWT_SECRET`

## Hints
- Syntax: `jwt.sign(payload, secret, options)`
- Payload example: `{ userId: '123', email: 'user@example.com' }`
- Options example: `{ expiresIn: '7d' }`
- Make sure you have JWT_SECRET in your `.env.local` file

## Setup
Before starting, ensure you have a `.env.local` file with:
```
JWT_SECRET=your-super-secret-key-change-this-in-production
```

The secret should be:
- Long and random
- Never committed to version control
- Different for each environment (dev, staging, production)

## Testing Your Solution

### Using curl:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Using Postman:
- Method: POST
- URL: `http://localhost:3000/api/auth/login`
- Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

## Expected Output
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMiLCJlbWFpbCI6InRlc3RAZXhhbXBsZS5jb20iLCJpYXQiOjE3MDk1NjE2NzgsImV4cCI6MTcxMDE2NjQ3OH0.zXzY1234abcd..."
}
```

The token should be a long string with three parts separated by dots (`.`):
- Header (algorithm and type)
- Payload (your data)
- Signature (verification)

## Verify Your Token
1. Copy the token from the response
2. Go to [https://jwt.io](https://jwt.io)
3. Paste your token in the "Encoded" section
4. You should see your payload decoded (userId, email, iat, exp)

**Important:** Notice that the payload is visible! Never put sensitive data like passwords in JWT tokens.

## Time Estimate
5-10 minutes

## Extension Challenge (Optional)
- Add a role field to the token (e.g., 'user' or 'admin')
- Try different expiration times and see how the `exp` field changes
- Create a refresh token with a longer expiration
