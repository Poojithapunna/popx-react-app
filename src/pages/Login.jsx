import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/account");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <input
          type="email"
          placeholder="Enter email address"
        />

        <input
          type="password"
          placeholder="Enter password"
        />

        <button
          className="disabled-btn"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;