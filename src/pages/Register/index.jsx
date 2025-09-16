import "./index.scss";
import { useForm } from "react-hook-form";
import back from "../../assets/back.png";
import out from "../../assets/out.svg";
import facebook from "../../assets/facebook.svg";
import twitter from "../../assets/twitter.svg";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Register Data:", data);
    alert(JSON.stringify(data));
  };

  return (
    <div className="register-page">
      {/* Sol tərəf */}
      <div className="register-left">
        <div className="register-image">
          <img src={back} alt="background" />
        </div>
        <div className="register-text">
          <p>
            Create your <br /> account
          </p>
          <p>Start your journey with us today!</p>
        </div>
      </div>

      {/* Sağ tərəf */}
      <div className="register-right">
        <div className="register-top">
          <div className="sign">
            <p className="account">Already have an account?</p>
            <p className="signup-link">Sign in</p>
          </div>
          <div className="register-exit">
            <img src={out} alt="exit" />
          </div>
        </div>

        <div className="register-box">
          <p className="box-text">Sign up with</p>
          <div className="social-login">
            <div className="social-btn">
              <img src={facebook} alt="" />
              <p>Register with Facebook</p>
            </div>
            <div className="social-btn">
              <img src={twitter} alt="" />
              <p>Register with Twitter</p>
            </div>
          </div>

          <p className="or-text">OR</p>

          <form onSubmit={handleSubmit(onSubmit)} className="register-form">
            <div>
              <input
                className="fullname"
                type="text"
                {...register("fullname", {
                  required: "Full name is required",
                })}
                placeholder="Full Name"
              />
              {errors.fullname && (
                <p className="error">{errors.fullname.message}</p>
              )}
            </div>

            <div>
              <input
                className="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                    message: "Email düzgün deyil",
                  },
                })}
                placeholder="Email"
              />
              {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            <div>
              <input
                className="password"
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 simvol olmalıdır",
                  },
                })}
                placeholder="Password"
              />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>

            <label className="terms" style={{ display: "flex", gap: "10px" }}>
              <input
                type="checkbox"
                {...register("terms", {
                  required: "You must accept the terms",
                })}
              />
              <p className="accept"> I agree to the Terms & Conditions</p>
            </label>
            {errors.terms && <p className="error">{errors.terms.message}</p>}

            <button type="submit" className="register-btn">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
