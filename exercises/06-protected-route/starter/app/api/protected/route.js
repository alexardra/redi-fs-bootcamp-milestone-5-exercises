import { NextResponse } from 'next/server';
// TODO: Import jsonwebtoken
// import jwt from 'jsonwebtoken';

/**
 * GET handler for /api/protected
 * A protected route that requires a valid JWT token
 *
 * @param {Request} request - The incoming request with Authorization header
 * @returns {Response} JSON response with user data or error
 */
export async function GET(request) {
  // TODO: Get the Authorization header
  // const authorization = request.headers.get('authorization');

  // TODO: Check if Authorization header exists
  // if (!authorization) {
  //   return NextResponse.json(
  //     { error: 'No token provided' },
  //     { status: 401 }
  //   );
  // }

  // TODO: Extract the token from the Authorization header
  // Format is: "Bearer TOKEN"
  // We need to split by space and get the second part
  // const token = authorization.split(' ')[1];

  // TODO: Check if token was successfully extracted
  // if (!token) {
  //   return NextResponse.json(
  //     { error: 'Invalid authorization format' },
  //     { status: 401 }
  //   );
  // }

  // TODO: Verify the token using jwt.verify()
  // Wrap in try-catch because jwt.verify() throws errors for invalid tokens
  // try {
    // TODO: Verify the token with the secret
    // const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // TODO: Token is valid! Return success response with user data
    // return NextResponse.json({
    //   message: 'Access granted',
    //   user: decoded,
    // });

  // } catch (error) {
    // Token verification failed (expired, invalid signature, etc.)
    // TODO: Return error response
    // return NextResponse.json(
    //   { error: 'Invalid or expired token' },
    //   { status: 401 }
    // );
  // }

  // Temporary return (remove when you complete the TODOs)
  return NextResponse.json({
    message: 'TODO: Implement token verification',
  });
}

// HINT: The Authorization header format is: "Bearer <token>"
// HINT: Use split(' ')[1] to extract just the token part
// HINT: jwt.verify() throws an error if the token is invalid - use try-catch!
// HINT: Status 401 = Unauthorized (not authenticated)
