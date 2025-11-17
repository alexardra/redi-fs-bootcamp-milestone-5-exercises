import { NextResponse } from 'next/server';
// TODO: Import jsonwebtoken
// import jwt from 'jsonwebtoken';

/**
 * POST handler for /api/auth/login
 * Authenticates a user and returns a JWT token
 *
 * @param {Request} request - The incoming request with email and password
 * @returns {Response} JSON response with authentication token
 */
export async function POST(request) {
  const body = await request.json();
  const { email, password } = body;

  // In a real application, you would:
  // 1. Find the user in the database by email
  // 2. Compare the password with the stored hash using bcrypt.compare()
  // 3. If invalid, return 401 Unauthorized

  // For this exercise, we'll skip the actual authentication
  // and just generate a token for any login attempt
  // (In exercise 9, you'll build the complete login flow)

  // Mock user data (in a real app, this comes from the database)
  const user = {
    id: '123456',
    email: email,
  };

  // TODO: Create the JWT payload
  // Include userId and email (never include password!)
  // const payload = {
  //   userId: user.id,
  //   email: user.email,
  // };

  // TODO: Get the JWT secret from environment variables
  // const secret = process.env.JWT_SECRET;

  // TODO: Define token options
  // Set expiration to 7 days
  // const options = {
  //   expiresIn: '7d',
  // };

  // TODO: Generate the JWT token
  // Use jwt.sign() with payload, secret, and options
  // const token = jwt.sign(payload, secret, options);

  // TODO: Return the response with the token
  // return NextResponse.json({
  //   message: 'Login successful',
  //   token: token,
  // });

  // Temporary return (remove when you complete the TODOs)
  return NextResponse.json({
    message: 'TODO: Implement JWT token generation',
    token: null,
  });
}

// HINT: jwt.sign() takes three parameters: (payload, secret, options)
// HINT: Payload should only contain non-sensitive data (it's readable!)
// HINT: Make sure JWT_SECRET is set in your .env.local file
// HINT: Common expiration formats: '1h', '7d', '30d', or seconds: 3600
