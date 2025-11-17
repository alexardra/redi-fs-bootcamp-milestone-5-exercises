# Student Quick Start Guide

Welcome to the Milestone 5 Practical Exercises! This guide will help you get started with the exercises and provide you with essential resources.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

Update the values in `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/twitter_clone
JWT_SECRET=your-super-secret-jwt-key-change-this
```

### 3. Start the Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app.

---

## Key Concepts Overview

### 1. Context API
The Context API allows you to share state across your entire application without prop drilling.

**Key Components:**
- `createContext()` - Creates a new context
- `Provider` - Provides the context value to child components
- `useContext()` - Hook to consume context in components

### 2. Dynamic API Routes
Dynamic routes allow you to create flexible API endpoints that respond to variable parameters.

**File naming:** `app/api/users/[id]/route.js`
- `[id]` becomes a dynamic parameter
- Access it via `params.id` in your route handler

### 3. HTTP Methods in API Routes
Next.js API routes support different HTTP methods as named exports.

**Available methods:**
- `GET` - Retrieve data
- `POST` - Create new data
- `PUT`/`PATCH` - Update data
- `DELETE` - Remove data

### 4. Password Hashing with bcrypt
Never store passwords in plain text! Use bcrypt to hash passwords before saving them.

**Key functions:**
- `bcrypt.hash(password, saltRounds)` - Hash a password
- `bcrypt.compare(password, hashedPassword)` - Verify a password

### 5. JWT (JSON Web Tokens)
JWTs are used to securely transmit information between parties and implement authentication.

**Structure:** `header.payload.signature`

**Key functions:**
- `jwt.sign(payload, secret)` - Create a token
- `jwt.verify(token, secret)` - Verify and decode a token

### 6. Middleware
Middleware runs before a request is completed. Use it to check authentication, redirect users, or modify requests.

**Location:** `middleware.js` in the root directory

### 7. Server-Side Rendering (SSR)
Fetch data on the server for each request, ensuring fresh data every time.

**In App Router:** Use `async` components and fetch directly

### 8. Protected Routes
Prevent unauthorized users from accessing certain pages or API endpoints.

**Strategies:**
- Client-side: Check auth state and redirect
- Server-side: Use middleware to validate tokens
- API Routes: Verify tokens before processing requests

---

## Essential Resources

### Official Documentation

**Next.js**
- [Next.js Documentation](https://nextjs.org/docs) - Complete Next.js guide
- [App Router](https://nextjs.org/docs/app) - Latest routing system
- [API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) - Building API endpoints
- [Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware) - Request interception
- [Data Fetching](https://nextjs.org/docs/app/building-your-application/data-fetching) - SSR, SSG, ISR

**React**
- [React Context API](https://react.dev/reference/react/createContext) - Official Context documentation
- [useContext Hook](https://react.dev/reference/react/useContext) - Using context in components
- [React Hooks](https://react.dev/reference/react) - All React hooks reference

**MongoDB**
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/) - Official Node.js driver docs
- [MongoDB CRUD Operations](https://www.mongodb.com/docs/manual/crud/) - Create, Read, Update, Delete
- [MongoDB Connection](https://www.mongodb.com/docs/drivers/node/current/fundamentals/connection/) - Connecting to MongoDB

**Security Libraries**
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js#readme) - Password hashing library
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken#readme) - JWT implementation for Node.js

### Tutorials & Guides

**Authentication in Next.js**
- [Next.js Authentication Docs](https://nextjs.org/docs/app/building-your-application/authentication) - Official authentication guide
- [JWT Authentication Tutorial](https://www.freecodecamp.org/news/how-to-sign-and-validate-json-web-tokens/) - Understanding JWTs

**Context API**
- [Context API Tutorial](https://react.dev/learn/passing-data-deeply-with-context) - React official tutorial
- [Context Best Practices](https://kentcdodds.com/blog/how-to-use-react-context-effectively) - Kent C. Dodds guide

**MongoDB with Next.js**
- [Next.js with MongoDB Example](https://github.com/vercel/next.js/tree/canary/examples/with-mongodb) - Official example
- [MongoDB University](https://university.mongodb.com/) - Free MongoDB courses

**API Development**
- [RESTful API Design](https://restfulapi.net/) - Best practices
- [HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status) - Understanding response codes

### Video Resources

**Next.js**
- [Next.js 14 Tutorial](https://www.youtube.com/watch?v=ZVnjOPwW4ZA) - Traversy Media
- [Next.js App Router Course](https://nextjs.org/learn) - Official interactive course

**Authentication**
- [JWT Explained](https://www.youtube.com/watch?v=7Q17ubqLfaM) - Web Dev Simplified
- [bcrypt Password Hashing](https://www.youtube.com/watch?v=O6cmuiTBZVs) - Web Dev Simplified

**MongoDB**
- [MongoDB Crash Course](https://www.youtube.com/watch?v=ofme2o29ngU) - Web Dev Simplified
- [MongoDB with Next.js](https://www.youtube.com/watch?v=MV4C3L2jwxo) - MongoDB official

### Helpful Tools

**Development**
- [Postman](https://www.postman.com/) - API testing tool
- [MongoDB Compass](https://www.mongodb.com/products/compass) - MongoDB GUI
- [JWT.io](https://jwt.io/) - JWT debugger and decoder

**VS Code Extensions**
- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code
- Thunder Client (Postman alternative)
- ESLint

---

## Common Patterns

### 1. Creating a Context
```javascript
'use client';
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
```

### 2. API Route with Multiple Methods
```javascript
import { NextResponse } from 'next/server';

export async function GET(request) {
  return NextResponse.json({ message: 'GET request' });
}

export async function POST(request) {
  const body = await request.json();
  return NextResponse.json({ message: 'POST request', data: body });
}
```

### 3. Dynamic API Route
```javascript
// app/api/users/[id]/route.js
export async function GET(request, { params }) {
  const userId = params.id;
  return NextResponse.json({ userId });
}
```

### 4. Hashing Passwords
```javascript
import bcrypt from 'bcrypt';

const saltRounds = 10;
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
```

### 5. Creating JWTs
```javascript
import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: user._id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);
```

---

## Exercise Workflow

For each exercise:

1. **Read the Exercise Description** - Understand what you need to build
2. **Check the Hints** - Use them if you get stuck
3. **Write Your Code** - Try to solve it yourself first
4. **Test Your Solution** - Use the browser or Postman
5. **Compare with Solution** - After attempting, check the solution file
6. **Understand Alternatives** - Read about different approaches

---

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` to test connection
- Check your `MONGODB_URI` in `.env.local`
- Try: `mongodb://127.0.0.1:27017/twitter_clone` instead of localhost

### bcrypt Installation Errors
- If you see errors during installation, try: `npm rebuild bcrypt`
- On Windows, you may need to install build tools

### JWT Errors
- Always use a strong, random secret for `JWT_SECRET`
- Never commit your `.env.local` file to version control
- Tokens expire - this is expected behavior!

### CORS Issues
- Next.js API routes have CORS enabled by default
- If testing from external tools, ensure proper headers are set

---

## Need Help?

- Check the exercise hints first
- Review the relevant documentation links above
- Ask your instructor during the session
- Collaborate with your classmates

Good luck with your exercises!
