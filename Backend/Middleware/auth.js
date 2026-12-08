// tokens.js file se JWT token verify karne wala function import kar rahe hain.
import { verifyAccessToken } from "../utils/tokens.js";

// Ye middleware check karta hai ke user login hai ya nahi.
export const authenticate = (req, res, next) => {

  // Request ke Authorization header se token nikal rahe hain.
  // Bearer token bhejne ka tareeqa hai aur token actual JWT hai.
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  // Check kar rahe hain ke Bearer ya token missing to nahi hai.
  if (scheme !== "Bearer" || !token) {

    // Agar token nahi mila to 401 error bhej kar request rok denge.
    return res.status(401).json({ message: "Token required" });
  }

  try {

    // Token ko verify kar rahe hain aur uski information hasil kar rahe hain.
    const payload = verifyAccessToken(token);

    // Check kar rahe hain ke token mein user ki ID aur role mojood hain.
    if (!payload.sub || !payload.role) {

      // Agar ID ya role missing hai to invalid token ka error bhejenge.
      return res.status(401).json({ message: "Invalid token" });
    }

    // Login user ki information req.user mein save kar rahe hain.
    // Is information ko aglay middleware aur controller mein use kar sakte hain.
    req.user = {

      // Token se user ki ID lekar req.user mein save kar rahe hain.
      id: payload.sub,

      // Token se user ka role lekar save kar rahe hain.
      // Role admin, customer ya rider ho sakta hai.
      role: payload.role
    };

    // Agar token valid hai to request ko aglay step par bhej rahe hain.
    next();

  } catch (error) {

    // Agar token invalid ya expire ho gaya hai to 401 error bhejenge.
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Ye middleware check karta hai ke user ko kisi route ko access karne ki permission hai ya nahi.
// roles mein un tamam roles ki list aati hai jinhein route access karne ki ijazat hai.
export const authorize = (...roles) => {

  // Ye ek middleware return karta hai jo user ka role check karega.
  return (req, res, next) => {

    // Check kar rahe hain ke login user ka role allowed roles mein mojood hai ya nahi.
    if (!roles.includes(req.user.role)) {

      // Agar user ka role allowed nahi hai to 403 error bhej kar access rok denge.
      return res.status(403).json({ message: "Access denied" });
    }

    // Agar user ka role allowed hai to request ko aglay step par bhej denge.
    next();
  };
};