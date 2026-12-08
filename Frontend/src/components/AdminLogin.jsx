
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import api from "../Api";

// Define validation rules for the admin login form
const adminLoginSchema = z.object({
  adminEmail: z.string().email("Please enter a valid email"),
  adminPassword: z.string().min(6, "Password must be at least 6 characters"),
});

function AdminLogin() {
  // Connect the form with React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // Apply Zod validation rules to the form
    resolver: zodResolver(adminLoginSchema),
  });

  // Used to move the user to another page
  const navigate = useNavigate();

  // This function runs when the admin submits the login form
  async function myFormSubmissionFunction(data) {
    try {
      // Send admin email and password to the backend
      const response = await api.post("/users/AdminLogin", {
        email: data.adminEmail,
        password: data.adminPassword
      });

      // Save the login token in browser storage
      localStorage.setItem("adminAccessToken", response.data.accessToken);

      // Open the admin dashboard after successful login
      navigate("/admin-dashboard");
    } catch (error) {
      // Show an error message if login fails
      alert(error.response?.data?.message || "Admin login failed");
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">

              {/* Display the website name */}
              <h1 className="h3 text-center text-dark mb-2">Bakehouse</h1>

              <div className="text-center mb-4">
                {/* Show the admin portal label */}
                <span className="badge bg-dark text-white px-3 py-2 fw-semibold">
                  Admin Portal Access
                </span>
              </div>

              {/* Submit the form after validation */}
              <form onSubmit={handleSubmit(myFormSubmissionFunction)}>
                <div className="mb-3">
                  <label htmlFor="adminEmail" className="form-label">
                    Email address
                  </label>

                  {/* Admin enters their email */}
                  <input
                    type="email"
                    id="adminEmail"
                    className="form-control"
                    placeholder="admin@bakehouse.com"
                    {...register("adminEmail")}
                  />

                  {/* Display email validation error */}
                  {errors.adminEmail && (
                    <span className="text-danger">{errors.adminEmail.message}</span>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="adminPassword" className="form-label">
                    Password
                  </label>

                  {/* Admin enters their password */}
                  <input
                    type="password"
                    id="adminPassword"
                    className="form-control"
                    placeholder="Enter admin password"
                    {...register("adminPassword")}
                  />

                  {/* Display password validation error */}
                  {errors.adminPassword && (
                    <span className="text-danger">{errors.adminPassword.message}</span>
                  )}
                </div>

                <div className="text-end mb-4">
                  {/* Forgot password link */}
                  <a href="#forgot-password" className="small text-muted text-decoration-none">
                    Forgot Password?
                  </a>
                </div>

                {/* Button to submit the admin login form */}
                <button type="submit" className="btn btn-dark w-100">
                  Login as Admin
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Make AdminLogin available for use in other files
export default AdminLogin;
