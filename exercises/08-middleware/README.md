# Exercise 8: Middleware Setup (Homework)

## Objective
Create middleware to protect routes and redirect unauthenticated users to the login page.

## What You'll Learn
- How Next.js middleware works
- How to protect multiple routes at once
- How to read cookies in middleware
- When to use middleware vs route-level protection

## Task
Complete the middleware in `starter/middleware.js`:

1. Check if the request path starts with `/dashboard`
2. Try to get the JWT token from cookies
3. If no valid token, redirect to `/login`
4. If valid token, allow the request to continue

## Requirements
- Create `middleware.js` in the root of your project (same level as `app/`)
- Check for protected routes (paths starting with `/dashboard`)
- Read token from cookies: `request.cookies.get('token')?.value`
- Verify the token using `jwt.verify()`
- Redirect unauthorized users: `NextResponse.redirect(new URL('/login', request.url))`
- Allow authorized users: `NextResponse.next()`

## Hints
- Middleware runs before the request is completed
- File location: `middleware.js` (root level, not inside `app/`)
- Use try-catch for token verification
- Don't forget to import jwt and NextResponse

## Setup
This exercise assumes you're storing the JWT in an httpOnly cookie named 'token'.

If you haven't implemented cookie-based auth yet, you can test by manually setting a cookie in your browser's DevTools.

## Testing Your Solution

### 1. Test without token (should redirect):
```bash
curl -v http://localhost:3000/dashboard
```
Should redirect (302) to /login

### 2. Test with invalid token (should redirect):
Set an invalid cookie and try to access /dashboard

### 3. Test with valid token (should allow):
- First, login and get a token
- Set it as a cookie
- Try to access /dashboard
- Should be allowed through

### Browser Testing:
1. Try to visit `/dashboard` without logging in
2. Should be redirected to `/login`
3. After logging in (with token in cookie), visit `/dashboard`
4. Should be allowed access

## Expected Behavior

**Without token or invalid token:**
- User tries to access `/dashboard`
- Middleware intercepts the request
- Checks for token in cookies
- No valid token found
- Redirects to `/login`

**With valid token:**
- User tries to access `/dashboard`
- Middleware intercepts the request
- Checks for token in cookies
- Token is valid
- Allows request to continue
- User sees the dashboard

## Time Estimate
15 minutes

## Key Concepts

**Middleware:**
- Runs before request completion
- Can modify request/response
- Runs on edge (fast)
- Good for authentication, redirects, rewrites
- Executes for every request that matches the matcher

**When to use Middleware:**
- Protecting multiple routes
- Redirecting based on auth status
- Adding headers to requests
- Logging/analytics
- Geolocation-based redirects

**When NOT to use Middleware:**
- Heavy computation (use route handlers)
- Database queries (use route handlers or server components)
- Complex business logic

## Extension Challenge (Optional)
- Protect multiple route groups (`/dashboard`, `/admin`, `/profile`)
- Add role-based access (redirect regular users trying to access `/admin`)
- Log all authentication attempts
- Add rate limiting
