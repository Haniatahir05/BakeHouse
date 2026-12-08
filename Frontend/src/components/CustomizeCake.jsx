import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCustomCake } from "../Api";

// FORM VALIDATION
const customizeCakeSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Customer name must be at least 2 characters"),

  flavour: z
    .string()
    .min(1, "Please select a flavour"),

  weight: z
    .string()
    .min(1, "Please select weight"),

  frosting: z
    .string()
    .min(1, "Please select frosting"),

  message: z
    .string()
    .min(2, "Message on cake is required"),

  instructions: z.string().optional(),
});

function CustomizeCake() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(customizeCakeSchema),
    defaultValues: {
      customerName: "",
      flavour: "",
      weight: "",
      frosting: "",
      message: "",
      instructions: "",
    },
  });

  // SUBMIT CUSTOM CAKE ORDER
  async function myFormSubmissionFunction(data) {
    try {
      const cakeData = {
        customerName: data.customerName,
        flavor: data.flavour,
        size: data.weight,
        frosting: data.frosting,
        message: data.message,
        instructions: data.instructions || "",
      };

      console.log("Sending custom cake data:", cakeData);

      const response = await createCustomCake(cakeData);

      console.log("Custom cake saved successfully:", response.data);

      alert("Custom cake request submitted successfully!");

      reset();

    } catch (error) {
      console.error(
        "Custom cake submission failed:",
        error.response?.data || error.message
      );

      alert("Failed to submit custom cake request. Please try again.");
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-md-5">

              <h1 className="h3 text-center text-dark mb-2">
                Bakehouse
              </h1>

              <p className="text-center text-muted mb-4">
                Customize Your Cake
              </p>

              <form onSubmit={handleSubmit(myFormSubmissionFunction)}>
                <div className="row g-3">

                  {/* CUSTOMER NAME */}
                  <div className="col-12">
                    <label
                      htmlFor="customerName"
                      className="form-label"
                    >
                      Customer Name
                    </label>

                    <input
                      type="text"
                      id="customerName"
                      className="form-control"
                      placeholder="Enter your full name"
                      {...register("customerName")}
                    />

                    {errors.customerName && (
                      <span className="text-danger">
                        {errors.customerName.message}
                      </span>
                    )}
                  </div>

                  {/* CAKE FLAVOUR */}
                  <div className="col-md-6">
                    <label
                      htmlFor="flavour"
                      className="form-label"
                    >
                      Cake Flavour
                    </label>

                    <select
                      id="flavour"
                      className="form-select"
                      {...register("flavour")}
                    >
                      <option value="">Select a flavour</option>
                      <option value="Chocolate">Chocolate Fudge</option>
                      <option value="Vanilla">Vanilla Sponge</option>
                      <option value="Red Velvet">Red Velvet</option>
                      <option value="Pineapple">Pineapple</option>
                    </select>

                    {errors.flavour && (
                      <span className="text-danger">
                        {errors.flavour.message}
                      </span>
                    )}
                  </div>

                  {/* CAKE WEIGHT */}
                  <div className="col-md-6">
                    <label
                      htmlFor="weight"
                      className="form-label"
                    >
                      Weight (Pounds)
                    </label>

                    <select
                      id="weight"
                      className="form-select"
                      {...register("weight")}
                    >
                      <option value="">Select weight</option>
                      <option value="2">2 pounds</option>
                      <option value="3">3 pounds</option>
                      <option value="5">5 pounds</option>
                    </select>

                    {errors.weight && (
                      <span className="text-danger">
                        {errors.weight.message}
                      </span>
                    )}
                  </div>

                  {/* FROSTING */}
                  <div className="col-12">
                    <label
                      htmlFor="frosting"
                      className="form-label"
                    >
                      Frosting
                    </label>

                    <select
                      id="frosting"
                      className="form-select"
                      {...register("frosting")}
                    >
                      <option value="">Select frosting</option>
                      <option value="Buttercream">Buttercream</option>
                      <option value="Chocolate Ganache">
                        Chocolate Ganache
                      </option>
                      <option value="Whipped Cream">Whipped Cream</option>
                      <option value="Cream Cheese">Cream Cheese</option>
                    </select>

                    {errors.frosting && (
                      <span className="text-danger">
                        {errors.frosting.message}
                      </span>
                    )}
                  </div>

                  {/* MESSAGE ON CAKE */}
                  <div className="col-12">
                    <label
                      htmlFor="message"
                      className="form-label"
                    >
                      Message on Cake
                    </label>

                    <input
                      type="text"
                      id="message"
                      className="form-control"
                      placeholder="e.g. Happy Birthday Sara!"
                      {...register("message")}
                    />

                    {errors.message && (
                      <span className="text-danger">
                        {errors.message.message}
                      </span>
                    )}
                  </div>

                  {/* SPECIAL DESIGN NOTES */}
                  <div className="col-12">
                    <label
                      htmlFor="instructions"
                      className="form-label"
                    >
                      Special Design Notes
                    </label>

                    <textarea
                      id="instructions"
                      className="form-control"
                      rows="4"
                      placeholder="e.g. Blue frosting with chocolate chips..."
                      {...register("instructions")}
                    ></textarea>
                  </div>

                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="btn btn-dark w-100 mt-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Submitting..."
                    : "Submit Custom Order"}
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomizeCake;