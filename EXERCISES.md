# Milestone 5 Practical Exercises

This document contains 10 practical exercises covering Advanced Next.js topics from Milestone 5.

**Session Structure:**
- Exercises 1-6: In-class practice (5-10 minutes each)
- Exercises 7-10: Homework assignments

---

## Exercise 1: Auth Context Setup (In-Class)

**Topic:** Context API
**Time:** 5-10 minutes
**Difficulty:** Easy

### Objective
Create a basic authentication context that can store and provide user information throughout the application.

### Task
Complete the `AuthContext` in `exercises/01-auth-context/starter/context/AuthContext.js`:
1. Create a context using `createContext`
2. Implement an `AuthProvider` component that manages user state
3. Export a custom `useAuth` hook for consuming the context

### Hints
- Use `useState` to manage the user object
- The provider should wrap around `children`
- The context value should include both `user` and `setUser`

### Testing
- Check that the context is created without errors
- Verify that `useAuth` can be imported in other components

---

## Exercise 2: Dynamic User API Route (In-Class)

**Topic:** Dynamic API Routes
**Time:** 5-10 minutes
**Difficulty:** Easy

### Objective
Create a dynamic API route that retrieves user information based on a user ID parameter.

### Task
Complete the API route in `exercises/02-dynamic-route/starter/app/api/users/[id]/route.js`:
1. Export a `GET` function
2. Extract the `id` from the `params` object
3. Return a JSON response with the user ID

### Hints
- The function signature is: `async function GET(request, { params })`
- Access the ID with: `params.id`
- Use `NextResponse.json()` to return data

### Testing
- Visit: `http://localhost:3000/api/users/123`
- You should see: `{ "userId": "123" }`

---

## Exercise 3: POST Request Handler (In-Class)

**Topic:** API Routes with HTTP Methods
**Time:** 5-10 minutes
**Difficulty:** Easy

### Objective
Create an API route that handles POST requests to create a new tweet.

### Task
Complete the API route in `exercises/03-post-handler/starter/app/api/tweets/route.js`:
1. Export a `POST` function
2. Parse the request body using `request.json()`
3. Return the received tweet data with a 201 status code

### Hints
- Use `await request.json()` to get the body
- Return: `NextResponse.json(data, { status: 201 })`

### Testing
Use Postman or curl:
```bash
curl -X POST http://localhost:3000/api/tweets \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello World","userId":"123"}'
```

---

## Exercise 4: Password Hashing (In-Class)

**Topic:** Security with bcrypt
**Time:** 5-10 minutes
**Difficulty:** Easy

### Objective
Implement password hashing using bcrypt before storing user passwords.

### Task
Complete the signup route in `exercises/04-password-hashing/starter/app/api/auth/signup/route.js`:
1. Import bcrypt
2. Hash the password using `bcrypt.hash()` with 10 salt rounds
3. Store the hashed password instead of plain text

### Hints
- `const hashedPassword = await bcrypt.hash(password, 10)`
- Always hash before storing, never store plain text passwords

### Testing
- Send a POST request with a password
- Check that the returned password is hashed (long string of random characters)

---

## Exercise 5: JWT Token Generation (In-Class)

**Topic:** JWT Authentication
**Time:** 5-10 minutes
**Difficulty:** Medium

### Objective
Generate a JWT token after successful user login.

### Task
Complete the login route in `exercises/05-jwt-generation/starter/app/api/auth/login/route.js`:
1. Import jsonwebtoken
2. Create a JWT token with user data (userId, email)
3. Set token expiration to 7 days
4. Return the token in the response

### Hints
- `jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' })`
- Payload should include user identification (id, email)
- Never include sensitive data like passwords in the token

### Testing
- POST login credentials
- Verify you receive a token (three parts separated by dots)
- Decode it at [jwt.io](https://jwt.io) to see the payload

---

## Exercise 6: Protected API Route (In-Class)

**Topic:** Middleware & Route Protection
**Time:** 10 minutes
**Difficulty:** Medium

### Objective
Protect an API route by verifying the JWT token before allowing access.

### Task
Complete the protected route in `exercises/06-protected-route/starter/app/api/protected/route.js`:
1. Extract the token from the Authorization header
2. Verify the token using `jwt.verify()`
3. If valid, allow the request; if not, return 401 Unauthorized

### Hints
- Get token: `request.headers.get('authorization')?.split(' ')[1]`
- Verify: `jwt.verify(token, process.env.JWT_SECRET)`
- Wrap in try-catch to handle invalid tokens

### Testing
```bash
# Without token (should fail)
curl http://localhost:3000/api/protected

# With token (should succeed)
curl http://localhost:3000/api/protected \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Exercise 7: Server-Side Rendering (Homework)

**Topic:** SSR Data Fetching
**Time:** 15 minutes
**Difficulty:** Medium

### Objective
Fetch user data on the server-side and render it in a Next.js page.

### Task
Complete the page in `exercises/07-ssr/starter/app/users/[id]/page.js`:
1. Make the page component `async`
2. Fetch user data from the API using the `id` param
3. Display the user information on the page
4. Handle loading and error states

### Hints
- App Router components can be async: `async function Page({ params })`
- Use `fetch()` directly in the component
- No need for `useEffect` or `useState` in server components

### Testing
- Visit: `http://localhost:3000/users/123`
- The page should display user data immediately
- Check the page source - data should be in the HTML (SSR)

---

## Exercise 8: Middleware Setup (Homework)

**Topic:** Next.js Middleware
**Time:** 15 minutes
**Difficulty:** Medium

### Objective
Create middleware to protect routes and redirect unauthenticated users.

### Task
Complete the middleware in `exercises/08-middleware/starter/middleware.js`:
1. Check if the request path starts with `/dashboard`
2. Verify the JWT token from cookies
3. If no valid token, redirect to `/login`
4. If valid, allow the request to continue

### Hints
- Get cookie: `request.cookies.get('token')?.value`
- Redirect: `NextResponse.redirect(new URL('/login', request.url))`
- Continue: `NextResponse.next()`

### Testing
- Try accessing `/dashboard` without logging in (should redirect)
- Log in and try again (should allow access)

---

## Exercise 9: Complete Login Flow (Homework)

**Topic:** Integration - Auth Flow
**Time:** 20 minutes
**Difficulty:** Hard

### Objective
Build a complete login API endpoint that validates credentials, compares hashed passwords, and returns a JWT.

### Task
Complete the login route in `exercises/09-login-flow/starter/app/api/auth/login/route.js`:
1. Get email and password from request body
2. Find the user in the database by email
3. Compare password with stored hash using `bcrypt.compare()`
4. If valid, generate and return a JWT token
5. If invalid, return 401 Unauthorized

### Hints
- `const isValid = await bcrypt.compare(password, user.password)`
- Return appropriate error messages for debugging
- Set proper status codes (200 for success, 401 for invalid credentials)

### Testing
- POST with correct credentials (should get token)
- POST with wrong password (should get 401)
- POST with non-existent email (should get 401)

---

## Exercise 10: Using Auth Context (Homework)

**Topic:** Context API Integration
**Time:** 15 minutes
**Difficulty:** Medium

### Objective
Create a component that uses the Auth Context to display user information and handle logout.

### Task
Complete the component in `exercises/10-context-consumer/starter/components/UserProfile.js`:
1. Use the `useAuth` hook to get user data
2. Display the user's name and email
3. Implement a logout function that clears the user
4. Show different UI for logged-in vs logged-out states

### Hints
- `const { user, setUser } = useAuth()`
- Logout: `setUser(null)`
- Conditional rendering: `{user ? <LoggedIn /> : <LoggedOut />}`

### Testing
- Component should show "Not logged in" initially
- After setting user in context, should display user info
- Logout button should clear the user state

---

## Completion Checklist

### In-Class Exercises (Complete during session)
- [ ] Exercise 1: Auth Context Setup
- [ ] Exercise 2: Dynamic User API Route
- [ ] Exercise 3: POST Request Handler
- [ ] Exercise 4: Password Hashing
- [ ] Exercise 5: JWT Token Generation
- [ ] Exercise 6: Protected API Route

### Homework Exercises (Complete after session)
- [ ] Exercise 7: Server-Side Rendering
- [ ] Exercise 8: Middleware Setup
- [ ] Exercise 9: Complete Login Flow
- [ ] Exercise 10: Using Auth Context

---

## Tips for Success

1. **Read the Student Quick Start Guide** first for concept overviews
2. **Start with the hints** if you're stuck
3. **Test each exercise** before moving to the next one
4. **Compare your solution** with the provided solution after attempting
5. **Ask questions** during the class session
6. **Experiment** - try different approaches and see what works

## Additional Resources

All resources and documentation links are available in `STUDENT_QUICK_START.md`.

Good luck!
