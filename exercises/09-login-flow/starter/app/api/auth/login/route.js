import { NextResponse } from 'next/server';
// TODO: Import bcrypt
// import bcrypt from 'bcrypt';

// TODO: Import jsonwebtoken
// import jwt from 'jsonwebtoken';

/**
 * Mock user database
 * In a real app, this would be queried from MongoDB
 *
 * The password for this user is: "password123"
 * It has been hashed using bcrypt with 10 salt rounds
 */
const MOCK_USERS = [
  {
    id: '123',
    email: 'test@example.com',
    // This is bcrypt hash of "password123"
    password: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    name: 'Test User',
  },
];

/**
 * POST handler for /api/auth/login
 * Authenticates a user and returns a JWT token
 *
 * @param {Request} request - The incoming request with email and password
 * @returns {Response} JSON response with token or error
 */
export async function POST(request) {
  // TODO: Parse the request body
  // const body = await request.json();
  // const { email, password } = body;

  // TODO: Validate that email and password are provided
  // if (!email || !password) {
  //   return NextResponse.json(
  //     { error: 'Email and password are required' },
  //     { status: 400 }
  //   );
  // }

  // TODO: Find the user by email
  // In a real app: const user = await db.collection('users').findOne({ email });
  // For this exercise, we'll use the mock data:
  // const user = MOCK_USERS.find(u => u.email === email);

  // TODO: If user not found, return error
  // IMPORTANT: Use generic message, don't reveal that email doesn't exist!
  // if (!user) {
  //   return NextResponse.json(
  //     { error: 'Invalid email or password' },
  //     { status: 401 }
  //   );
  // }

  // TODO: Compare the provided password with the hashed password
  // Use bcrypt.compare() - it's an async function, so await it!
  // const isValidPassword = await bcrypt.compare(password, user.password);

  // TODO: If password is invalid, return error
  // IMPORTANT: Use the same generic message!
  // if (!isValidPassword) {
  //   return NextResponse.json(
  //     { error: 'Invalid email or password' },
  //     { status: 401 }
  //   );
  // }

  // TODO: Password is valid! Create JWT token
  // const payload = {
  //   userId: user.id,
  //   email: user.email,
  //   // Don't include password or sensitive data!
  // };

  // TODO: Sign the token
  // const token = jwt.sign(
  //   payload,
  //   process.env.JWT_SECRET,
  //   { expiresIn: '7d' }
  // );

  // TODO: Return success response with token
  // Don't include the password in the response!
  // return NextResponse.json({
  //   message: 'Login successful',
  //   token: token,
  //   user: {
  //     id: user.id,
  //     email: user.email,
  //     name: user.name,
  //     // Never include: password
  //   },
  // });

  // Temporary return (remove when you complete the TODOs)
  return NextResponse.json({
    message: 'TODO: Implement complete login flow',
  });
}

// HINTS:
// 1. bcrypt.compare() returns true if password matches, false if it doesn't
// 2. Always use the same error message for "user not found" and "wrong password"
// 3. Never reveal which part of the credentials was wrong (security!)
// 4. Test with: email: "test@example.com", password: "password123"
// 5. Make sure JWT_SECRET is set in your .env.local file
