import { useState } from "react";
import { useDispatch } from "react-redux";
import "../styles/login.css"; 
import { login } from "../redux/actions/login";
import { useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const [emailid, setEmail] = useState("jayesh@email.com");
  const [password, setPassword] = useState("jayesh123");
  const [showPopup, setShowPopup] = useState(false);


  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
  dispatch(login({ emailid, password }))
  .then(() => {
    navigate("/dashboard");
  })
  .catch((error) => {
    console.error("Login failed:", error);
    // Optional: show error to user
  });
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="emailid"
          placeholder="Email"
          value={emailid}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>

      {showPopup && (
        <div className="popup">
          ✅ Login Successful!
        </div>
      )}
    </div>
  );
}

export default Login;
