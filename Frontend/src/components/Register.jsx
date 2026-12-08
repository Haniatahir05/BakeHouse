
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../Api";

// Define validation rules for the signup form
const registerSchema = z
  .object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().min(10, "Phone number must be at least 10 characters"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm password is required"),
    terms: z.boolean().refine((value) => value, "You must accept the terms"),
  })
  // Check if password and confirm password are the same
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

function Signup() {
  // Connect the form with React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // Apply Zod validation rules
    resolver: zodResolver(registerSchema),

    // Set terms checkbox to false by default
    defaultValues: {
      terms: false,
    },
  });

  // Used to move the user to another page
  const navigate = useNavigate();

  // This function runs when the user submits the signup form
  async function myFormSubmissionFunction(data) {
    try {
      // Send customer details to the backend
      await api.post("/users/Signup", {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        password: data.password
      });

      // Open the login page after successful signup
      navigate("/login");
    } catch (error) {
      // Show an error message if signup fails
      alert(error.response?.data?.message || "Signup failed");
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm bg-light">
            <div className="card-body p-4 p-md-5">

              {/* Display the website name */}
              <h1 className="h3 text-center text-dark fw-bold mb-2">BakeHouse</h1>
              <p className="text-center text-secondary mb-4">Create your account</p>

              {/* Submit the form after validation */}
              <form onSubmit={handleSubmit(myFormSubmissionFunction)}>
                <div className="mb-3">
                  <label htmlFor="fullName" className="form-label text-dark fw-semibold">
                    Full name
                  </label>

                  {/* User enters their full name */}
                  <input
                    type="text"
                    id="fullName"
                    className="form-control"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    {...register("fullName")}
                  />

                  {/* Display full name validation error */}
                  {errors.fullName && (
                    <span className="text-danger">{errors.fullName.message}</span>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label text-dark fw-semibold">
                    Email address
                  </label>

                  {/* User enters their email */}
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder="Enter your email"
                    autoComplete="email"
                    {...register("email")}
                  />

                  {/* Display email validation error */}
                  {errors.email && <span className="text-danger">{errors.email.message}</span>}
                </div>

                <div className="mb-3">
                  <label htmlFor="phone" className="form-label text-dark fw-semibold">
                    Phone number
                  </label>

                  {/* User enters their phone number */}
                  <input
                    type="tel"
                    id="phone"
                    className="form-control"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    {...register("phone")}
                  />

                  {/* Display phone validation error */}
                  {errors.phone && <span className="text-danger">{errors.phone.message}</span>}
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label text-dark fw-semibold">
                    Password
                  </label>

                  {/* User creates a password */}
                  <input
                    type="password"
                    id="password"
                    className="form-control"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    {...register("password")}
                  />

                  {/* Display password validation error */}
                  {errors.password && (
                    <span className="text-danger">{errors.password.message}</span>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label text-dark fw-semibold">
                    Confirm password
                  </label>

                  {/* User enters the password again */}
                  <input
                    type="password"
                    id="confirmPassword"
                    className="form-control"
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    {...register("confirmPassword")}
                  />

                  {/* Display confirm password error */}
                  {errors.confirmPassword && (
                    <span className="text-danger">{errors.confirmPassword.message}</span>
                  )}
                </div>

                <div className="form-check mb-2">
                  {/* Checkbox for accepting terms and conditions */}
                  <input
                    type="checkbox"
                    id="terms"
                    className="form-check-input"
                    {...register("terms")}
                  />
                  <label htmlFor="terms" className="form-check-label text-secondary small">
                    I agree to the Terms &amp; Conditions
                  </label>
                </div>

                {/* Display terms checkbox error */}
                {errors.terms && <span className="text-danger">{errors.terms.message}</span>}

                {/* Button to create a new account */}
                <button type="submit" className="btn btn-dark fw-bold w-100 mt-3">
                  Create Account
                </button>

                <p className="text-center text-secondary small mt-4 mb-0">
                  Already have an account?{" "}

                  {/* Link to the login page */}
                  <Link to="/login" className="text-decoration-none text-dark fw-bold">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Make Signup available in other files
export default Signup;
