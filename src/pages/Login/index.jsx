import "./index.scss";
import back from "../../assets/back.png";
import out from "../../assets/out.svg";
import facebook from "../../assets/facebook.svg";
import twitter from "../../assets/twitter.svg";
import okey from "../../assets/okey.svg";
import { useForm } from "react-hook-form";
export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert(JSON.stringify(data));
  };
  return (
    <div className="login-page">
      {/* Sol tərəf */}
      <div className="login-left">
        <div className="login-image">
          <img src={back} alt="background" />
        </div>
        <div className="login-text">
          <p>
            Go places you've <br />
            dreamed of.
          </p>
          <p>
            Wafer dessert danish. Powder toffee cookie jelly <br />
            beans bear claw jelly-o gingerbread halvah. and{" "}
          </p>
        </div>
      </div>

      <div className="login-right">
        <div className="login-top">
          <div className="sign">
            <p className="account">Don't have an account?</p>
            <p className="signup-link">Sign up</p>
          </div>

          <div className="login-exit">
            <img src={out} alt="exit" />
          </div>
        </div>

        <div className="login-box">
          <p className="box-text">Sign in with</p>
          <div className="social-login">
            <div className="social-btn">
              <img src={facebook} alt="" />
              <p>Login with Facebook</p>
            </div>
            <div className="social-btn">
              <img src={twitter} alt="" />
              <p>Login with Twitter</p>
            </div>
          </div>

          <p className="or-text">OR</p>

          <form onSubmit={handleSubmit(onSubmit)} className="login-form">
            <div>
              <input
                className="email"
                type="email"
                {...register("email", {
                  required: "Email is important",
                  pattern: {
                    value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                    message: "Email düzgün deyil",
                  },
                })}
                placeholder="Email"
              />
              {errors.email && <p>{errors.email.message}</p>}
            </div>

            <div>
              <input
                className="password"
                type="password"
                {...register("password", {
                  required: "Password is important",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 simvol olmalıdır",
                  },
                })}
                placeholder="Password"
              />
              {errors.password && <p>{errors.password.message}</p>}
            </div>
            <div className="login-options">
              <div className="stay-signed">
                <img src={okey} alt="" />
                <p>Stay signed in</p>
              </div>
              <p className="forgot">Forgot password?</p>
            </div>

            <button type="submit" className="login-btn">
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
