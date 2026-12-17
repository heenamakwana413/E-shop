
import React, { useEffect, useState } from "react";
import instance from "../AxiosInstance/AxiosInstance";

const MyAccount = () => {
  const [profile, setProfile] = useState({});

  const fetchProfile = async () => {
    try {
      const response = await instance.get("/api/user/profile");

      console.log(response.data.user);

      setProfile(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <>
      <div className="container py-5">
        <div className="row g-4">

          {/* Left Sidebar */}
          <div className="col-lg-3">
            <div className="bg-white shadow-sm rounded-4 p-4">

              <div className="text-center mb-4">
                <img
                  src={
                    profile.image
                      ? `http://localhost:3000/upload/${profile.image}`
                      : "https://via.placeholder.com/100"
                  }
                  alt="Profile"
                  className="rounded-circle border p-1 mb-3"
                  style={{
                    width: "90px",
                    height: "90px",
                    objectFit: "cover",
                  }}
                />

                <h5 className="mb-2">{profile.fullname}</h5>

                <p className="text-muted small">{profile.email}</p>

                <span className="badge bg-primary-subtle text-primary rounded-pill p-2">
                  <i className="bi bi-person-circle me-1"></i>
                  {profile.role}
                </span>
              </div>

              <hr />

              <div className="d-flex flex-column gap-2">

                <button className="btn btn-primary text-start p-3">
                  <i className="bi bi-box-seam me-3"></i>
                  My Orders
                  <span className="badge bg-white text-primary float-end">
                    3
                  </span>
                </button>

                <button className="btn btn-light text-start p-3">
                  <i className="bi bi-heart me-3"></i>
                  Wishlist
                </button>

                <button className="btn btn-light text-start p-3">
                  <i className="bi bi-credit-card me-3"></i>
                  Payment Methods
                </button>

                <button className="btn btn-light text-start p-3">
                  <i className="bi bi-star me-3"></i>
                  My Reviews
                </button>

                <button className="btn btn-light text-start p-3">
                  <i className="bi bi-geo-alt me-3"></i>
                  Addresses
                </button>

                <button className="btn btn-light text-start p-3">
                  <i className="bi bi-gear me-3"></i>
                  Account Settings
                </button>

              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-9">
            <div className="bg-white shadow-sm rounded-4 p-4">
              <h4>My Orders</h4>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default MyAccount;
