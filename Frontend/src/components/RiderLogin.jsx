
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import api from "../Api";

// Define validation rules for the rider login form
const riderLoginSchema = z.object({
  riderEmail: z.string().min(2, "Rider email or phone is required"),
  riderPassword: z.string().min(6, "Password must be at least 6 characters"),
  rememberRider: z.boolean().optional(),
});

function RiderLogin() {
  // Connect the form with React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // Apply Zod validation rules
    resolver: zodResolver(riderLoginSchema),

    // Set Remember Me checkbox to false by default
    defaultValues: { rememberRider: false },
  });

  // Used to move the rider to another page
  const navigate = useNavigate();

  // This function runs when the rider submits the login form
  async function myFormSubmissionFunction(data) {
    try {
      // Send rider email and password to the backend
      const response = await api.post("/users/RiderLogin", {
        email: data.riderEmail,
        password: data.riderPassword
      });

      // Save the rider login token in browser storage
      localStorage.setItem("riderAccessToken", response.data.accessToken);

      // Open the rider dashboard after successful login
      navigate("/rider-dashboard");
    } catch (error) {
      // Show an error message if login fails
      alert(error.response?.data?.message || "Rider login failed");
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm bg-light">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                {/* Display the website name */}
                <h1 className="h3 text-dark fw-bold mb-2">BakeHouse</h1>

                {/* Show the rider portal label */}
                <span className="badge bg-dark text-white px-3 py-2 fw-semibold">
                  Delivery Rider Portal
                </span>
              </div>

              {/* Submit the form after validation */}
              <form onSubmit={handleSubmit(myFormSubmissionFunction)}>
                <div className="mb-3">
                  <label htmlFor="riderEmail" className="form-label text-dark fw-semibold">
                    Rider Email / Phone
                  </label>

                  {/* Rider enters their email or phone */}
                  <input
                    type="text"
                    id="riderEmail"
                    className="form-control"
                    placeholder="rider@bakehouse.com"
                    {...register("riderEmail")}
                  />

                  {/* Display email or phone validation error */}
                  {errors.riderEmail && (
                    <span className="text-danger">{errors.riderEmail.message}</span>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="riderPassword" className="form-label text-dark fw-semibold">
                    Password
                  </label>

                  {/* Rider enters their password */}
                  <input
                    type="password"
                    id="riderPassword"
                    className="form-control"
                    placeholder="Enter your password"
                    {...register("riderPassword")}
                  />

                  {/* Display password validation error */}
                  {errors.riderPassword && (
                    <span className="text-danger">{errors.riderPassword.message}</span>
                  )}
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    {/* Remember Me checkbox */}
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id="rememberRider"
                      {...register("rememberRider")}
                    />
                    <label className="form-check-label text-secondary small" htmlFor="rememberRider">
                      Remember Me
                    </label>
                  </div>

                  {/* Forgot password link */}
                  <a href="#forgot" className="text-decoration-none small text-dark fw-semibold">
                    Forgot Password?
                  </a>
                </div>

                {/* Button to submit the rider login form */}
                <button type="submit" className="btn btn-dark fw-bold w-100 py-2">
                  Login as Rider
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Make RiderLogin available in other files
export default RiderLogin;
