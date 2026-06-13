import { useState } from "react";
import { auth } from "../firebase";

import {
  createUserWithEmailAndPassword
} from "firebase/auth";

function Register({ switchToLogin }) {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const registerUser = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Registration Successful");

    } catch(error) {

      alert(error.message);

    }

  };

 return (
  <div className="login-container">

    <div className="login-card">

      <div className="logo-section">
        <div className="logo-icon">💰</div>
        <h1>Expense Tracker</h1>
      </div>

      <p>Create your account</p>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={registerUser}>
        Register
      </button>

      <div className="auth-switch">
        Already have an account?
        <button onClick={switchToLogin}>
          Login
        </button>
      </div>

    </div>

  </div>
);
}

export default Register;