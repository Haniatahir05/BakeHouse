
// Import the jsonwebtoken package.
// It is used to create and verify JWT tokens.
import jwt from "jsonwebtoken";

// Function to generate an access token for a user.
// It receives the user's information as an argument.
export const signAccessToken = (user) => {

  // Create and return a new JWT access token.
  return jwt.sign(

    // Payload contains the user's role.
    { role: user.role },

    // Secret key used to generate the token.
    // This key is stored in the .env file.
    process.env.ACCESS_TOKEN_SECRET,

    {
      // Set HS256 as the token generation algorithm.
      algorithm: "HS256",

      // Set the token expiration time to one day.
      expiresIn: "1d",

      // Store the user's ID as the token subject.
      // user._id is the ID of the user in MongoDB.
      // String() converts the ID into a string.
      subject: String(user._id)
    }
  );
};

// Function to verify an existing access token.
// It receives the JWT token as an argument.
export const verifyAccessToken = (token) => {

  // Check the token's signature and validity.
  return jwt.verify(

    // The JWT token received from the request.
    token,

    // Use the same secret key that was used to generate the token.
    process.env.ACCESS_TOKEN_SECRET,

    {
      // Allow only the HS256 algorithm for token verification.
      algorithms: ["HS256"]
    }
  );
};
