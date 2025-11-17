// TODO: Import NextResponse from next/server
// import { NextResponse } from 'next/server';

// TODO: Import jsonwebtoken
// import jwt from 'jsonwebtoken';

/**
 * Middleware function that runs before requests are completed
 * Used to protect routes and enforce authentication
 *
 * @param {Request} request - The incoming request object
 * @returns {Response} Either continues the request or redirects
 */
export function middleware(request) {
  // TODO: Get the pathname from the request
  // const { pathname } = request.nextUrl;

  // TODO: Check if the path starts with '/dashboard'
  // if (pathname.startsWith('/dashboard')) {

    // TODO: Try to get the token from cookies
    // const token = request.cookies.get('token')?.value;

    // TODO: If no token, redirect to login
    // if (!token) {
    //   return NextResponse.redirect(new URL('/login', request.url));
    // }

    // TODO: Verify the token
    // Use try-catch because jwt.verify() throws on invalid tokens
    // try {
      // TODO: Verify the token with the secret
      // jwt.verify(token, process.env.JWT_SECRET);

      // TODO: Token is valid, allow the request to continue
      // return NextResponse.next();

    // } catch (error) {
      // Token is invalid or expired
      // TODO: Redirect to login
      // return NextResponse.redirect(new URL('/login', request.url));
    // }
  // }

  // For all other paths, allow the request
  // TODO: Return NextResponse.next();
}

// TODO: Configure which routes this middleware should run on
// export const config = {
//   matcher: ['/dashboard/:path*'], // Protects /dashboard and all sub-paths
// };

// HINT: Middleware runs on every request that matches the config.matcher
// HINT: Use request.cookies.get('token')?.value to safely get the cookie
// HINT: NextResponse.redirect() needs a full URL, use: new URL(path, request.url)
// HINT: NextResponse.next() allows the request to continue
