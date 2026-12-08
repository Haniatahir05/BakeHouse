
// Import Navigate to redirect users to another page.
import { Navigate } from 'react-router-dom';

// Store each role's token name and related page routes.
const roleAccess = {
  admin: {
    tokenKey: 'adminAccessToken', // Name of the admin token stored in localStorage.
    login: '/admin-login',        // Admin login page.
    dashboard: '/admin-dashboard', // Admin dashboard page.
  },
  customer: {
    tokenKey: 'customerAccessToken', // Name of the customer token.
    login: '/login',                 // Customer login page.
    dashboard: '/customer-dashboard', // Customer dashboard page.
  },
  rider: {
    tokenKey: 'riderAccessToken', // Name of the rider token.
    login: '/rider-login',        // Rider login page.
    dashboard: '/rider-dashboard', // Rider dashboard page.
  },
};

// Protect pages by checking the user's login token and role.
// role comes from Router.jsx, and children are the page components.
function ProtectedRoute({ role, children }) {

  // Get token name and routes for the required role.
  const requiredRole = roleAccess[role];

  // Get the user's token from browser localStorage.
  const token = localStorage.getItem(requiredRole.tokenKey);

  // Continue checking only if a token exists.
  if (token) {
    try {
      // Split the JWT into parts and get its payload.
      const payloadPart = token.split('.')[1];

      // Convert URL-safe Base64 characters into normal Base64 characters.
      const base64 = payloadPart.replace(/-/g, '+').replace(/_/g, '/');

      // Add padding to make the Base64 string valid.
      const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');

      // Decode the payload and convert it into a JavaScript object.
      const payload = JSON.parse(decodeURIComponent(
        Array.from(atob(paddedBase64), (character) =>
          // Convert each character into its encoded form.
          `%${character.charCodeAt(0).toString(16).padStart(2, '0')}`
        ).join('')
      ));

      // Check whether the token role matches, user ID exists, and token has not expired.
      if (payload.role === role && payload.sub && payload.exp * 1000 > Date.now()) {

        // Allow the user to open the requested page.
        return children;
      }

      // Remove the token if its information is not valid.
      localStorage.removeItem(requiredRole.tokenKey);

    } catch {
      // Remove the token if its payload cannot be decoded.
      localStorage.removeItem(requiredRole.tokenKey);
    }
  }

  // Check whether another user role has a token stored in localStorage.
  const currentRole = Object.keys(roleAccess).find((key) =>
    localStorage.getItem(roleAccess[key].tokenKey)
  );

  // Redirect to the current user's dashboard or the required login page.
  return (
    <Navigate
      // Open the current role's dashboard, or the required role's login page.
      to={currentRole ? roleAccess[currentRole].dashboard : requiredRole.login}

      // Replace the current browser history entry after redirecting.
      replace
    />
  );
}

// Export this component so Router.jsx can use it.
export default ProtectedRoute;
