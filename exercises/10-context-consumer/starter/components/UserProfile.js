'use client';

// TODO: Import the useAuth hook from Exercise 1
// import { useAuth } from '../context/AuthContext';

/**
 * UserProfile Component
 * Displays user information when logged in,
 * or a login prompt when logged out
 */
export default function UserProfile() {
  // TODO: Get user and setUser from the Auth Context
  // const { user, setUser } = useAuth();

  // TODO: Create a logout function
  // const handleLogout = () => {
  //   setUser(null);
  //   // Optional: Also clear token from storage
  //   // localStorage.removeItem('token');
  // };

  // TODO: Create a mock login function (for testing)
  // In a real app, this would call your login API
  // const handleMockLogin = () => {
  //   setUser({
  //     id: '123',
  //     name: 'John Doe',
  //     email: 'john@example.com',
  //   });
  // };

  // TODO: If user is not logged in, show logged out UI
  // if (!user) {
  //   return (
  //     <div className="user-profile logged-out">
  //       <h2>Not logged in</h2>
  //       <p>Please log in to continue</p>
  //       <button onClick={handleMockLogin}>
  //         Login (Mock)
  //       </button>
  //     </div>
  //   );
  // }

  // TODO: If user is logged in, show their information
  // return (
  //   <div className="user-profile logged-in">
  //     <h2>Welcome, {user.name}!</h2>
  //     <p>Email: {user.email}</p>
  //     <p>User ID: {user.id}</p>
  //     <button onClick={handleLogout}>
  //       Logout
  //     </button>
  //   </div>
  // );

  // Temporary return (remove when you complete the TODOs)
  return (
    <div className="user-profile">
      <p>TODO: Implement UserProfile component</p>
    </div>
  );
}

// HINTS:
// 1. This component needs 'use client' because it uses hooks
// 2. Use conditional rendering: if (!user) return <LoggedOut />
// 3. The logout function just needs to call setUser(null)
// 4. Make sure the AuthProvider wraps this component in the component tree
