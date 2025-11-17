# Exercise 1: Auth Context Setup

## Objective
Create a basic authentication context that can store and provide user information throughout the application.

## What You'll Learn
- How to create a React Context
- How to use the Context Provider pattern
- How to create custom hooks for context consumption

## Task
Complete the `AuthContext` in `starter/context/AuthContext.js`:

1. Create a context using `createContext`
2. Implement an `AuthProvider` component that manages user state
3. Export a custom `useAuth` hook for consuming the context

## Requirements
- Use `useState` to manage the user object
- The provider should accept `children` as props and wrap them
- The context value should include both `user` and `setUser`
- Add `'use client'` directive at the top (required for client components in Next.js)

## Hints
- `createContext()` takes a default value (can be `undefined`)
- The Provider component needs a `value` prop
- Custom hook pattern: `export const useAuth = () => useContext(AuthContext)`

## Testing Your Solution
1. Navigate to `http://localhost:3000/exercises/01-auth-context`
2. The page should display without errors
3. You should see "Testing Auth Context" as the heading

## Expected Output
No visual output yet, but the context should be created without errors and ready to use in the next exercises.

## Time Estimate
5-10 minutes
