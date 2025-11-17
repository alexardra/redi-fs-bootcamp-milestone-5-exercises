'use client';

// TODO: Import necessary React hooks
// import { createContext, useContext, useState } from 'react';

// TODO: Create the AuthContext using createContext()
// const AuthContext = ...

/**
 * AuthProvider component that wraps the application
 * and provides authentication state to all children
 */
export function AuthProvider({ children }) {
  // TODO: Create state for user using useState
  // Initialize with null (no user logged in)
  // const [user, setUser] = useState(null);

  // TODO: Create the value object to pass to the Provider
  // It should contain: { user, setUser }
  // const value = { ... };

  // TODO: Return the Provider component with the value
  // and wrap the children
  return (
    <div>
      {/* Replace this div with: <AuthContext.Provider value={value}> */}
      {children}
      {/* Don't forget to close: </AuthContext.Provider> */}
    </div>
  );
}

/**
 * Custom hook to use the AuthContext
 * This makes it easier to consume the context in components
 */
// TODO: Export a useAuth hook that returns useContext(AuthContext)
// export const useAuth = () => useContext(AuthContext);
