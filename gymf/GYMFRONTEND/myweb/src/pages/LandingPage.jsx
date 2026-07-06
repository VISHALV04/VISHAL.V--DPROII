import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LandingPage({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  function handleSignup(e) {
    e.preventDefault();

    axios.post("http://localhost:8080/users/register", signupData)
      .then(() => {
        alert("Signup Successful! Now Login.");
        setIsLogin(true);
      })
      .catch((err) => alert(err.response?.data || "Signup failed"));
  }

  function handleLogin(e) {
    e.preventDefault();

    axios.post("http://localhost:8080/users/login", loginData)
      .then((res) => {
        localStorage.setItem("token", res.data);
        setIsLoggedIn(true);
        navigate("/dashboard");
      })
      .catch(() => alert("Invalid Email or Password"));
  }

  return (
    <div>
      <h1>Gym Management System</h1>

      {isLogin ? (
        <div>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  email: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({
                  ...loginData,
                  password: e.target.value,
                })
              }
            />

            <button type="submit">Login</button>
          </form>

          <br />

          <button onClick={() => setIsLogin(false)}>
            Go To Signup
          </button>
        </div>
      ) : (
        <div>
          <h2>Signup</h2>

          <form onSubmit={handleSignup}>
            <input
              type="text"
              placeholder="Name"
              value={signupData.name}
              onChange={(e) =>
                setSignupData({
                  ...signupData,
                  name: e.target.value,
                })
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={signupData.email}
              onChange={(e) =>
                setSignupData({
                  ...signupData,
                  email: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={signupData.password}
              onChange={(e) =>
                setSignupData({
                  ...signupData,
                  password: e.target.value,
                })
              }
            />

            <button type="submit">Signup</button>
          </form>

          <br />

          <button onClick={() => setIsLogin(true)}>
            Go To Login
          </button>
        </div>
      )}
    </div>
  );
}

export default LandingPage;