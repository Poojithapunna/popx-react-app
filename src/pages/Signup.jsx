import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/account");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="text"
          placeholder="Phone Number"
        />

        <input
          type="email"
          placeholder="Email Address"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <input
          type="text"
          placeholder="Company Name"
        />

        <div className="radio-section">
          <p>Are you an Agency?</p>

          <label>
            <input
              type="radio"
              name="agency"
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
            />
            No
          </label>
        </div>

        <button
          className="create-btn"
          onClick={handleSignup}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;