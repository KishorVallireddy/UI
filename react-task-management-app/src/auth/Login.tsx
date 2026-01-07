import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { login } from "../auth/authSlice";
import "./Login.css";

function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const token = useAppSelector((s) => s.auth?.token);

  const [Username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    dispatch(login({ Username, password }));
  }

  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h2>Login</h2>
        <input placeholder="Username" value={Username} onChange={e => setUsername(e.target.value)} required/>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required/>
        <button>Login</button>
        <p><a href="/register">Create account</a></p>
      </form>
    </div>
  );
}

export default Login;
