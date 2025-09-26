import "./index.scss";
import "react-phone-input-2/lib/style.css";
import account from "../../assets/account.svg";
import { useForm, Controller } from "react-hook-form";
import PhoneInput from "react-phone-input-2";

export default function BookAll() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <div className="bookall-container">
      {/* Header */}
      <div className="bookall-header">
        <div className="bookall-step">
          <p className="number">1</p>
          <p className="contact">Contact details</p>
        </div>
        <p className="bookall-description">
          We'll use this information to send you confirmation and updates about
          your booking
        </p>
      </div>

      {/* Signed in info */}
      <div className="bookall-account">
        <img src={account} alt="account" />
        <p>Signed in as</p>
      </div>

      {/* Form */}
      <form className="bookall-form" onSubmit={handleSubmit(onSubmit)}>
        {/* First name */}
        <div className="form-row">
          <div className="form-group" id="firstname-group">
            <label>First name</label>
            <input
              type="text"
              className="form-input"
              {...register("fullname", { required: "This field is required" })}
            />
            {errors.fullname && (
              <p className="form-error">{errors.fullname.message}</p>
            )}
          </div>

          {/* Last name */}
          <div className="form-group" id="lastname-group">
            <label>Last name</label>
            <input
              type="text"
              className="form-input"
              {...register("lastname", { required: "This field is required" })}
            />
            {errors.lastname && (
              <p className="form-error">{errors.lastname.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div className="form-group" id="email-group">
          <label>Email</label>
          <input
            type="email"
            className="form-input"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^@]+@[^@]+\.[^@]+$/,
                message: "Invalid email address",
              },
            })}
          />
          {errors.email && <p className="form-error">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div className="form-group" id="phone-group">
          <label>Phone Number</label>
          <Controller
            name="phone"
            control={control}
            rules={{ required: "Phone number is required" }}
            render={({ field, fieldState }) => (
              <>
                <PhoneInput
                  country={"az"}
                  value={field.value}
                  onChange={field.onChange}
                  inputClass="form-input"
                />
                {fieldState.error && (
                  <p className="form-error">{fieldState.error.message}</p>
                )}
              </>
            )}
          />
        </div>
        {/* Terms & Conditions */}
        <div className="form-group terms-group">
          <input
            type="checkbox"
            id="terms"
            {...register("terms", {
              required: "You must accept terms to continue",
            })}
          />
          <label htmlFor="terms">
            Get emails with special offers, inspiration, tips, and other
            updates. You can unsubscribe at any <br /> time.
          </label>
          {errors.terms && <p className="form-error">{errors.terms.message}</p>}
        </div>

        {/* Button */}
        <button className="form-submit" type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}
