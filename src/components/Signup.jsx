import { useState } from "react";
import { useDispatch } from "react-redux";
import { signUp } from "../redux/actions/signup.action";
import "../styles/signup.css";

function SignUp() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    skills: [],
    emailid: "",
    password: "",
  });
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSkills = (e) => {
    const skills = e.target.value.split(",").map((skill) => skill.trim());
    setForm((prev) => ({ ...prev, skills }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, emailid, password } = form;
    if (!firstName || !lastName || !emailid || !password) {
      alert("Required fields: First Name, Last Name, Email, Password");
      return;
    }

    dispatch(signUp(form));
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
<div className={`signup-container page`}>
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        <input
          type="text"
          name="firstName"
          placeholder="First Name *"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name *"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          onChange={handleSkills}
        />
        <input
          type="email"
          name="emailid"
          placeholder="Email *"
          value={form.emailid}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password *"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Sign Up</button>
      </form>

      {showPopup && (
        <div className="popup">🎉 Sign-Up Successful!</div>
      )}
    </div>
  );
}

export default SignUp;
