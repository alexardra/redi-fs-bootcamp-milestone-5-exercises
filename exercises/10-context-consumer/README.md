# Exercise 10: Using Auth Context (Homework)

## Objective
Create a component that uses the Auth Context to display user information and handle logout functionality.

## What You'll Learn
- How to consume context in components
- Managing authentication state client-side
- Conditional rendering based on auth state
- Client-side logout implementation

## Task
Complete the component in `starter/components/UserProfile.js`:

1. Use the `useAuth` hook to access auth context
2. Display user information when logged in
3. Show login prompt when logged out
4. Implement a logout function that clears user state
5. Use conditional rendering for different UI states

## Requirements
- Component must be a client component (`'use client'`)
- Use the `useAuth` hook from Exercise 1
- Display user's name and email when logged in
- Show "Not logged in" message when logged out
- Implement logout button that calls `setUser(null)`
- Use conditional rendering (`user ? <LoggedIn /> : <LoggedOut />`)

## Hints
- Import and use: `const { user, setUser } = useAuth();`
- Conditional rendering: `{user ? <div>Logged in</div> : <div>Not logged in</div>}`
- Logout: `const handleLogout = () => setUser(null);`
- This component must have `'use client'` directive (uses hooks)

## Testing Your Solution

### 1. Initial State (no user):
Component should show:
```
Not logged in
Please log in to continue

[Login Button]
```

### 2. After setting user in context:
In another component or DevTools, set a user:
```javascript
setUser({ id: '123', name: 'John Doe', email: 'john@example.com' });
```

Component should now show:
```
Welcome, John Doe!
Email: john@example.com

[Logout Button]
```

### 3. After clicking Logout:
Should return to "Not logged in" state

## Expected Component Structure

```jsx
'use client';

export default function UserProfile() {
  const { user, setUser } = useAuth();

  if (!user) {
    return (
      // Show logged out UI
    );
  }

  return (
    // Show logged in UI
  );
}
```

## Time Estimate
15 minutes

## Integration with Login Flow

In a complete application, this component would work with the login flow:

1. User logs in (Exercise 9)
2. Token is stored
3. User data is set in Context: `setUser(userData)`
4. This component displays user info
5. User clicks logout
6. Context is cleared: `setUser(null)`
7. Component shows logged out state

## Extension Challenge (Optional)
- Add a loading state while checking authentication
- Fetch user data from API on mount
- Persist auth state to localStorage
- Add user avatar/profile picture
- Create a dropdown menu with user options
- Add protected route redirection on logout
