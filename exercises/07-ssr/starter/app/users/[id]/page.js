// This is a Server Component (default in App Router)
// No 'use client' directive needed

/**
 * User Profile Page with Server-Side Rendering
 * Fetches and displays user data from the server
 *
 * @param {Object} props - Page props
 * @param {Object} props.params - Dynamic route parameters
 * @param {string} props.params.id - User ID from the URL
 */
// TODO: Make this function async
// export default async function UserPage({ params }) {
export default function UserPage({ params }) {

  // TODO: Extract the user ID from params
  // const userId = params.id;

  // TODO: Fetch user data from the API
  // We'll use JSONPlaceholder API for testing
  // const response = await fetch(
  //   `https://jsonplaceholder.typicode.com/users/${userId}`
  // );

  // TODO: Check if the user was found
  // if (!response.ok) {
  //   return (
  //     <div>
  //       <h1>User not found</h1>
  //       <p>No user exists with ID: {userId}</p>
  //     </div>
  //   );
  // }

  // TODO: Parse the JSON response
  // const user = await response.json();

  // TODO: Return the JSX to display user information
  return (
    <div>
      <h1>User Profile</h1>
      <p>TODO: Display user information here</p>
      {/* Example: */}
      {/* <h2>{user.name}</h2> */}
      {/* <p>Email: {user.email}</p> */}
      {/* <p>Username: {user.username}</p> */}
    </div>
  );
}

// HINT: In the App Router, components are Server Components by default
// HINT: Server Components can be async and use await
// HINT: No need for useState or useEffect - just fetch directly!
// HINT: The data will be rendered on the server and sent as HTML to the browser
