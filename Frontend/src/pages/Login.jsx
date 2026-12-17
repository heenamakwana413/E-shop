import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    //send backend
    try {
      const response = await axios.post(
        "http://localhost:3000/api/user/login",
        { email, password },
      );
      alert(response.data.message);
      console.log(response.data);

      localStorage.setItem("userId", response.data.userId);
      localStorage.setItem("userEmail", response.data.userEmail);
      localStorage.setItem("userFullname", response.data.userFullname);
      localStorage.setItem("userToken", response.data.token);
      localStorage.setItem("userRole", response.data.userRole);
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };
  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-4 px-3">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              <h1 className="text-center mb-4 fw-bold"> Login Form </h1>
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Enter Email</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Enter Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 rounded-3"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
