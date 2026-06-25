import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  function handleSignup() {
    alert("Successfully Signed Up!");
    navigate("/login"); // Redirect to Login page after signup
  }

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Sign Up</h1>

        <input type="text" placeholder="Enter Name" />
        <input type="email" placeholder="Enter Email" />
        <input type="password" placeholder="Enter Password" />

        <button onClick={handleSignup}>Sign Up</button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;