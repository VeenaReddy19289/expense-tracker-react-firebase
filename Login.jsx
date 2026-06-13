import { useState } from "react";
import { auth } from "../firebase";

import {
  signInWithEmailAndPassword
} from "firebase/auth";

function Login({ switchToRegister }) {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const loginUser = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful");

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

      <p>Track your expenses smartly</p>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={loginUser}>
        Login
      </button>

      <div className="auth-switch">
        Don't have an account?
        <button onClick={switchToRegister}>
          Register
        </button>
      </div>

    </div>

  </div>
);
}

export default Login;