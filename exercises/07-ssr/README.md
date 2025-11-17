# Exercise 7: Server-Side Rendering (Homework)

## Objective
Fetch user data on the server-side and render it in a Next.js page using Server-Side Rendering (SSR).

## What You'll Learn
- How Server-Side Rendering works in Next.js App Router
- Difference between server and client components
- How to fetch data directly in server components
- Benefits of SSR for SEO and performance

## Task
Complete the page in `starter/app/users/[id]/page.js`:

1. Make the page component `async`
2. Fetch user data from the API using the `id` param
3. Display the user information on the page
4. Handle the case when no user is found

## Requirements
- Page component must be `async`
- Use `fetch()` to get data from your API or a mock API
- Extract `id` from `params`
- Display user information (name, email, etc.)
- Return a "User not found" message if the API returns 404

## Hints
- Server components can be async: `async function Page({ params }) { ... }`
- Use fetch directly: `const res = await fetch('...');`
- No need for `useState` or `useEffect` in server components!
- Access params: `params.id`
- For testing, you can use JSONPlaceholder API: `https://jsonplaceholder.typicode.com/users/${id}`

## Testing Your Solution

Visit these URLs in your browser:
- `http://localhost:3000/users/1` - Should display user 1
- `http://localhost:3000/users/2` - Should display user 2
- `http://localhost:3000/users/999` - Should show "User not found"

## Expected Output

For a valid user (e.g., /users/1):
```
User Profile

Name: Leanne Graham
Email: Sincere@april.biz
Username: Bret
```

For an invalid user (e.g., /users/999):
```
User not found
```

## Verify SSR is Working

1. **View Page Source:**
   - Right-click on the page
   - Select "View Page Source"
   - You should see the user data in the HTML (not just a loading skeleton)
   - This proves the data was rendered on the server!

2. **Disable JavaScript:**
   - In Chrome DevTools, press F12
   - Press Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows)
   - Type "Disable JavaScript"
   - Refresh the page
   - The content should still be visible (because it's server-rendered)

## Time Estimate
15 minutes

## Key Concepts

**Server Component (default in App Router):**
- Renders on the server
- Can directly fetch data (no useEffect needed)
- Can be async
- Reduces client-side JavaScript
- Better for SEO

**Client Component ('use client'):**
- Renders on the client (browser)
- Can use hooks (useState, useEffect, etc.)
- Can handle user interactions
- Required for interactivity

## Extension Challenge (Optional)
- Add loading and error states
- Fetch additional data (user's posts, albums, etc.)
- Style the page with Tailwind CSS
- Add a link back to all users
