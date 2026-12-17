import React, { useState } from "react";
import { Link } from "react-router-dom";
import instance from "../AxiosInstance/AxiosInstance";
import { useEffect } from "react";

const AddtoCart = () => {
  const [products, setProducts] = useState([]);
  const [shipping, setShipping] = useState(4.99);
  const [coupon, setCoupon] = useState("");

  const fetchProduct = async () => {
    try {
      const response = await instance.get("/api/cart/my-cart");
      console.log(response.data.cart);
      setProducts(response.data.cart);
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const changeQuantity = async (id, value) => {
    const product = products.find((p) => p._id === id);
    if (!product) return;
    const quantity = Math.max(1, Number(product.quantity || 1) + value);
    try {
      const response = await instance.put(`/api/cart/update-cart/${id}`, {
        quantity,
      });
      setProducts((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, quantity: response.data.cart.quantity } : p,
        ),
      );
      console.log(response.data.cart.quantity);
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const product = await instance.delete(`/api/cart/delete-cart/${id}`);
      console.log(product);
      alert(product.data.message);
      fetchProduct();
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const subtotal = products.reduce((sum, p) => {
    const price = Number(p.productId?.productPrice || 0);
    const quantity = Number(p.quantity || 1);
    return sum + price * quantity;
  }, 0);

  const tax = subtotal * 0.1;
  const total = subtotal + tax + shipping;

  useEffect(() => {
    if (subtotal >= 300) {
      setShipping(0);
    } else if (shipping === 0) {
      setShipping(4.99);
    }
  }, [subtotal, shipping]);

 
const handlePayment = async (total) => {
  try {
    // Step 1: Create order in backend
    const response = await instance.post("/api/order/create-order", {
      amount: total,
      currency: "INR",
    });

    // Step 2: Get Razorpay order details
    const { id: order_id, amount, currency } = response.data.order;

    // Step 3: Razorpay options
    const options = {
      key: "rzp_test_U7DzQXHxE0BkgY",
      amount: amount,
      currency: currency,
      name: "ESHOP",
      description: "Test Transaction",
      order_id: order_id,

      // Step 4: Payment success
      handler: async (paymentResponse) => {
        try {
          const verifyResponse = await instance.post(
            "/api/order/verify-payment",
            {
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
            }
          );

          alert(verifyResponse.data.message);

          // Refresh cart after successful order
          if (verifyResponse.data.success) {
            fetchProduct();
          }

        } catch (error) {
          console.error(
            "Verification error:",
            error.response?.data || error
          );

          alert(
            error.response?.data?.message ||
            "Payment verification failed"
          );
        }
      },

      prefill: {
        name: "John Doe",
        email: "john.doe@example.com",
        contact: "9999999999",
      },

      theme: {
        color: "#3399cc",
      },
    };

    // Step 5: Open Razorpay
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();

  } catch (error) {
    console.error(
      "Payment initiation error:",
      error.response?.data || error
    );

    alert(error.response?.data?.message || "Payment initiation failed");
  }
};

  return (
    <>
      <div className="bg-light py-4 mb-5">
        <div className="container d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Cart</h4>
          <div>
            <Link to="/" className="text-decoration-none">
              Home
            </Link>
            <span className="mx-2">/</span> Cart
          </div>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <div className="row border-bottom pb-3 mb-4 text-uppercase small">
                <div className="col-6">Product</div>
                <div className="col-2 text-center">Price</div>
                <div className="col-2 text-center">Quantity</div>
                <div className="col-2 text-center">Total</div>
              </div>

              {products.length === 0 ? (
                <div className="text-center py-5">
                  <h5>Your Cart is Empty</h5>
                  <Link to="/shop" className="btn btn-primary mt-3">
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                products.map((p) => (
                  <div className="border rounded-4 p-3 mb-3" key={p._id}>
                    <div className="row align-items-center g-2">
                      <div className="col-12 col-md-6">
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={`http://localhost:3000/upload/${p.productId?.Image}`}
                            alt={p.productId?.productName}
                            className="border rounded-4 p-2"
                            width={100}
                            height={70}
                          />

                          <div>
                            <h6>{p.productId?.productName}</h6>
                            <span className="badge bg-light text-secondary border me-2">
                              Color: {p.color}
                            </span>
                            <span className="badge bg-light text-secondary border">
                              Size: {p.size}
                            </span>
                            <br />

                            <button
                              onClick={() => removeProduct(p._id)}
                              className="btn btn-link text-secondary p-0 mt-2 small"
                            >
                              <i className="fa-regular fa-trash-can me-1"></i>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="col-4 col-md-2 text-center">
                        <strong>
                          ${Number(p.productId?.productPrice || 0).toFixed(2)}
                        </strong>
                        {p.oldPrice && (
                          <div className="text-secondary small text-decoration-line-through">
                            ${p.oldPrice.toFixed(2)}
                          </div>
                        )}
                      </div>

                      <div className="col-4 col-md-2 text-center">
                        <div className="border rounded-pill d-flex justify-content-around align-items-center py-2">
                          <button
                            onClick={() => changeQuantity(p._id, -1)}
                            disabled={Number(p.quantity || 1) <= 1}
                            className="btn btn-sm btn-outline-dark"
                          >
                            −
                          </button>
                          <span>{p.quantity || 1}</span>
                          <button
                            onClick={() => changeQuantity(p._id, 1)}
                            className="btn btn-sm btn-outline-dark "
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="col-4 col-md-2 text-center">
                        <strong className="text-primary">
                          $
                          {(
                            Number(p.productId?.productPrice || 0) *
                            Number(p.quantity || 1)
                          ).toFixed(2)}
                        </strong>
                      </div>
                    </div>
                  </div>
                ))
              )}

              <div className="border-top pt-4 mt-1 d-flex flex-wrap gap-3 justify-content-between">
                <div className="input-group" style={{ maxWidth: "360px" }}>
                  <input
                    className="form-control rounded-start-pill"
                    placeholder="Coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button
                    className="btn btn-primary rounded-end-pill px-4"
                    onClick={() => alert("Coupon feature coming soon!")}
                  >
                    Apply
                  </button>
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-primary rounded-pill"
                    onClick={fetchProduct}
                  >
                    ↻ Update
                  </button>
                  <button
                    className="btn btn-outline-danger rounded-pill"
                    onClick={fetchProduct}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h5 className="border-bottom pb-3 mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-4">
                <span className="text-secondary">Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="mb-4">
                <p className="text-secondary mb-3">Shipping</p>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    checked={shipping === 4.99}
                    onChange={() => setShipping(4.99)}
                  />
                  <label className="form-check-label">
                    Standard Delivery - $4.99
                  </label>
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    checked={shipping === 12.99}
                    onChange={() => setShipping(12.99)}
                  />
                  <label className="form-check-label">
                    Express Delivery - $12.99
                  </label>
                </div>

                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    checked={shipping === 0}
                    disabled={subtotal < 300}
                    onChange={() => setShipping(0)}
                  />
                  <label className="form-check-label">
                    Free Shipping (Orders over $300)
                  </label>
                </div>
              </div>

              <div className="d-flex justify-content-between mb-4">
                <span className="text-secondary">Tax (10%)</span>
                <strong>${tax.toFixed(2)}</strong>
              </div>

              <div className="d-flex justify-content-between mb-4">
                <span className="text-secondary">Discount</span>
                <span className="badge bg-success-subtle text-success rounded-pill">
                  -$0.00
                </span>
              </div>

              <div className="bg-light border rounded-3 p-3 mb-4 d-flex justify-content-between">
                <strong>Total</strong>
                <h4 className="mb-0 text-primary">${total.toFixed(2)}</h4>
              </div>

              <button
                className="btn btn-primary rounded-pill py-3 fw-bold mb-3"
                disabled={products.length === 0}
                onClick={() => handlePayment(total.toFixed(2))}
              >
                Proceed to Checkout →
              </button>

              <Link
                to="/shop"
                className="btn btn-light rounded-pill text-primary"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddtoCart;
