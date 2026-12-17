import React from "react";
import instance from "../AxiosInstance/AxiosInstance";

const Card = ({ item }) => {
  const addToCart = async () => {
    try {
      const response = await instance.post("/api/cart/add", {
        productId: item._id,
        quantity: 1,
      });
      console.log(response);
      alert(response.data.message);
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  return (
    <>
      <div className="card col-6 col-md-4 col-lg-3">
        <img
          width={80}
          height={200}
          src={`http://localhost:3000/upload/${item.Image}`}
          className="card-img-top"
          alt={item.productName}
        />

        <div className="card-body">
          <h5 className="card-title">{item.productName}</h5>
          <p className="card-text">{item.productDesc}</p>
          <p className="card-price">{item.productPrice}</p>

          <button type="button" className="btn btn-primary" onClick={addToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default Card;
