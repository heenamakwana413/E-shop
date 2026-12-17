import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const fullname = localStorage.getItem("userFullname");

  return (
    <>
      <div className="container">
        <h4>{fullname ? `welcome: ${fullname}` : ""}</h4>
      </div>
      <section id="hero" className="py-4 py-lg-5">
        <div className="container">
          <div className="row align-items-center g-4">
            {/* Left Side */}
            <div
              className="col-lg-6 col-12 "
              style={{ boxSizing: "border-box" }}
            >
              <div className="content text-center text-lg-start">
                <span className="bg-body-secondary text-primary rounded-pill px-3 py-2 d-inline-block">
                  New Collection 2025
                </span>

                <h1 className="mt-4">
                  Discover Stylish <br />
                  <span className="text-primary">Fashion </span>
                  For Every <br />
                  Season
                </h1>

                <p className="mt-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                  leo. Vestibulum ante ipsum primis in faucibus.
                </p>

                {/* Buttons */}
                <div className="hero-btn d-flex flex-column flex-md-row gap-3">
                  <Link
                    className="btn text-light"
                    style={{ background: "#0a4db8" }}
                    to={"/shop"}
                  >
                    Shop now
                    <i className="fa-solid fa-arrow-right ms-1"></i>
                  </Link>

                  <button className="btn btn-light text-dark">
                    View Collection
                  </button>
                </div>

                {/* Features */}
                <div className="hero-features py-4 d-flex flex-column flex-lg-row align-items-center align-items-lg-start gap-3">
                  <div className="features-item">
                    <i className="fa-solid fa-truck mx-2 text-primary"></i>
                    <span>Free Shipping</span>
                  </div>

                  <div className="features-item">
                    <i className="fa-solid fa-lock mx-2 text-primary"></i>
                    <span>Secure Payment</span>
                  </div>

                  <div className="features-item">
                    <i className="fa-solid fa-arrow-rotate-left mx-2 text-primary"></i>
                    <span>Easy Returns</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="col-lg-6 col-12">
              <div className="position-relative d-flex justify-content-center">
                {/* Main Image */}
                <img src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-f-9.webp" alt="Hero" className="img-fluid w-100" />

                {/* Hoodie Card */}
                <div
                  className="summer position-absolute d-flex align-items-center start-0 shadow-sm rounded-1 gap-2 p-2"
                  style={{ top: "20%" }}
                >
                  <img
                    src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-4.webp"
                    alt="Product"
                    style={{ height: "50px" }}
                  />

                  <div className="detail">
                    <h6 className="mb-1">Hoodie</h6>
                    <p className="mb-0">₹1,199</p>
                  </div>
                </div>

                {/* Dress Card */}
                <div
                  className="top position-absolute end-0 d-flex align-items-center gap-2 shadow-sm rounded p-2"
                  style={{ bottom: "20%" }}
                >
                  <img
                    src="https://bootstrapmade.com/content/demo/eStore/assets/img/product/product-3.webp"
                    alt="Product"
                    style={{ height: "50px" }}
                  />

                  <div className="detail">
                    <h6 className="mb-1">Dress</h6>
                    <p className="mb-0">₹2,999</p>
                  </div>
                </div>

                {/* Discount */}
                <div
                  className="discount position-absolute d-flex flex-column justify-content-center align-items-center text-light rounded-circle fw-bold"
                  style={{
                    top: "0",
                    right: "10%",
                    width: "80px",
                    height: "80px",
                    background: "#0a4db8",
                    fontSize: "22px",
                  }}
                >
                  <span>30%</span>
                  <span>Off</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      jsx
      <section className="mt-3">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-md-6 col-lg-3">
              <div className="d-flex flex-column align-items-center text-center">
                <i className="fa-solid fa-truck fs-4 mb-2"></i>

                <span className="fs-5 fw-semibold">Free Shipping</span>

                <p className="mt-2">
                  Nulla sit morbi vestibulum eros duis amet, consectetur vitae
                  lacus. Ut quis tempor felis sed nunc viverra.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <div className="d-flex flex-column align-items-center text-center">
                <i className="fa-solid fa-sack-dollar fs-4 mb-2"></i>

                <span className="fs-5 fw-semibold">Money Back Guarantee</span>

                <p className="mt-2">
                  Money Back Guarantee Nullam gravida felis ac nunc tincidunt,
                  sed malesuada justo pulvinar. Vestibulum nec diam vitae eros.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <div className="d-flex flex-column align-items-center text-center">
                <i className="fa-solid fa-percent fs-4 mb-2"></i>

                <span className="fs-5 fw-semibold">Discount Offers</span>

                <p className="mt-2">
                  Nulla ipsum nisi vel adipiscing amet, dignissim consectetur
                  ornare. Vestibulum quis posuere elit auctor.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 col-lg-3">
              <div className="d-flex flex-column align-items-center text-center">
                <i className="fa-solid fa-headset fs-4 mb-2"></i>

                <span className="fs-5 fw-semibold">24/7 Support</span>

                <p className="mt-2">
                  Ipsum dolor amet sit consectetur adipiscing, nullam vitae
                  euismod tempor nunc felis vestibulum ornare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
