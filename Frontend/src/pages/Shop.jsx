import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Card from '../Component/Card'
import instance from '../AxiosInstance/AxiosInstance';

const Shop = () => {
  const [product,setProduct] = useState([]);
  const fetchProduct = async() => {
    try {
      const response = await instance.get("/api/product/all-product");
      console.log(response.data.product);
      setProduct(response.data.product);
    } catch (error) {
      console.log(error)
    }
  };

  useEffect(() =>{
    fetchProduct();
  },[]);

  return (
    <>
     <div className="container">
      <div className="row">
        {product.map((item) => (
          <Card key={item._id} item={item} />
        ))}
        </div>
      </div> 
    </>
  );
}

export default Shop;
