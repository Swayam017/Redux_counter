import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

function Header() {
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  const dispatch = useDispatch();

  return (
    <header className="header">
      <h2>Redux Toolkit App</h2>

      <div className="header-right">
        {isAuthenticated ? (
          <>
            <span className="status logged-in">
              Logged In
            </span>

            <button
              className="logout-btn"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </>
        ) : (
          <span className="status logged-out">
            Not Logged In
          </span>
        )}
      </div>
    </header>
  );
}

export default Header;