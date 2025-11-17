import { NextResponse } from 'next/server';
// TODO: Import bcrypt
// import bcrypt from 'bcrypt';

/**
 * POST handler for /api/auth/signup
 * Registers a new user with hashed password
 *
 * @param {Request} request - The incoming request with email and password
 * @returns {Response} JSON response with user data
 */
export async function POST(request) {
  const body = await request.json();
  const { email, password } = body;

  // TODO: Define the number of salt rounds
  // 10 is the recommended minimum for security
  // const saltRounds = 10;

  // TODO: Hash the password using bcrypt
  // IMPORTANT: This is an async operation - don't forget await!
  // const hashedPassword = await bcrypt.hash(password, saltRounds);

  // In a real application, you would now save the user to the database
  // with the hashed password. NEVER save the plain text password!

  // For this exercise, we'll just return the user object
  // const user = {
  //   email: email,
  //   password: hashedPassword, // Return the hashed password (for demo purposes only!)
  // };

  // TODO: Return the response
  // return NextResponse.json({
  //   message: 'User registered successfully',
  //   user: user,
  // }, { status: 201 });

  // Temporary return (remove this when you complete the TODO above)
  return NextResponse.json({
    message: 'TODO: Implement password hashing',
    user: {
      email,
      password: 'PLAIN_TEXT_PASSWORD_DO_NOT_DO_THIS', // This is insecure!
    },
  });
}

// HINT: bcrypt.hash() takes two parameters: (password, saltRounds)
// HINT: Always await bcrypt.hash() - it's an async function!
// HINT: The hashed password will be a 60-character string starting with $2b$
