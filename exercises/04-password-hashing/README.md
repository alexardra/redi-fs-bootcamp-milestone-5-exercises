# Exercise 4: Password Hashing

## Objective
Implement password hashing using bcrypt before storing user passwords.

## What You'll Learn
- Why you should never store plain text passwords
- How to use bcrypt to hash passwords
- Understanding salt rounds and security

## Task
Complete the signup route in `starter/app/api/auth/signup/route.js`:

1. Import bcrypt
2. Hash the password using `bcrypt.hash()` with 10 salt rounds
3. Return the response with the hashed password (in a real app, you'd save this to the database)

## Requirements
- Import bcrypt: `import bcrypt from 'bcrypt';`
- Use 10 salt rounds (good balance between security and performance)
- Hash the password before "storing" it
- Use async/await syntax

## Hints
- Syntax: `const hashedPassword = await bcrypt.hash(password, saltRounds);`
- Salt rounds of 10 is the minimum recommended (higher = more secure but slower)
- The hash will be a long string (60 characters)
- The same password will create different hashes each time (bcrypt adds a random salt)

## Testing Your Solution

### Using curl:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"myPassword123"}'
```

### Using Postman:
- Method: POST
- URL: `http://localhost:3000/api/auth/signup`
- Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "myPassword123"
}
```

## Expected Output
```json
{
  "message": "User registered successfully",
  "user": {
    "email": "test@example.com",
    "password": "$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy"
  }
}
```

**Important:** The hashed password should:
- Start with `$2b$` (bcrypt identifier)
- Be 60 characters long
- Look like random characters
- Be different each time you run it (even with the same password)

## Time Estimate
5-10 minutes

## Security Note
Never store passwords in plain text! This is one of the most important security practices in web development. Bcrypt is specifically designed for password hashing because:
- It's slow (prevents brute force attacks)
- It automatically adds a random salt (prevents rainbow table attacks)
- It's one-way (can't be reversed)

## Extension Challenge (Optional)
- Try different salt rounds (8, 10, 12) and observe the time difference
- Add password strength validation (minimum length, special characters, etc.)
