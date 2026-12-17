import React, { useDebugValue, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';


const Register = () => {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const fileRef = useRef();
  const navigate = useNavigate();

  const handleRegistrater = async (e) => {
    e.preventDefault();

    console.log(fullName);
    console.log(email);
    console.log(password);
    console.log(fileRef.current.files[0]);
    const file =  fileRef.current.files[0];

    // used send formdata append add new data 
    const formData  = new FormData();
    formData.append("fullname",fullName);  
    formData.append("email",email);  
    formData.append("password",password);
    formData.append("file", file);


    // send backend
    try {
      const response = await axios.post("http://localhost:3000/api/user/register",formData,);
      console.log(response);
    } catch (error) {
      console.log(error);
    }

    localStorage.setItem("email", email);
    localStorage.setItem("fullName", fullName);
    localStorage.setItem("password", password);
    localStorage.setItem("profile", fileRef);
    alert("Registration successfully!!");
    navigate("/sign-in");
  };
  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100 justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              <h1 className="text-center mb-4 fw-bold">Registration Form</h1>
              <form onSubmit={handleRegistrater}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Enter Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Enter your full name"
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Enter Email ID
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Profile Image:
                  </label>
                  <input
                    type="file"
                    className="form-control form-control-lg"
                    ref={fileRef}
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
export default Register;
