import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";

function Auth() {
  const dispatch = useDispatch();

  const handleLogin = (e) => {
    e.preventDefault();

    dispatch(login());
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Welcome Back!</h1>

        <p className="auth-description">
          Please login to continue
        </p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Auth;