import React, { useEffect, useRef, useState } from "react";
import instance from "../AxiosInstance/AxiosInstance";

const ManageProduct = (e) => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [editId, setEditId] = useState("");
  const [previewImg, setPreviewImg] = useState("");
  const [category, setCategory] = useState([]);

  const productImage = useRef();

  const [product, setProduct] = useState([]);
  const fetchProduct = async () => {
    try {
      const response = await instance.get("/api/product/all-product");
      console.log(response.data.product);
      setProduct(response.data.product);
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const fetchCategory = async () => {
    try {
      const category = await instance.get("/api/category/all-category");
      console.log(category.data.category);
      setCategory(category.data.category);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategory();
    fetchProduct();
  }, []);

  const handleProduct = async (e) => {
    e.preventDefault();
    const image = productImage.current.files[0];

    const formData = new FormData();
    formData.append("productName", productName);
    formData.append("productPrice", productPrice);
    formData.append("productDesc", productDesc);
    formData.append("categoryId", categoryId);

    if (image) {
      formData.append("image", image);
    }
    try {
      if (editId) {
        const response = await instance.put(
          `/api/product/product-edit/${editId}`,
          formData,
        );
        alert(response.data.messaage);
        setProductName("");
        setProductPrice("");
        setProductDesc("");
        setPreviewImg("");
        setCategoryId("");
        setEditId("");
        productImage.current.value = "";
        fetchProduct();
      } else {
        const response = await instance.post(
          "/api/product/product-Managment",
          formData,
        );
        alert(response.data.messaage);
        setProductName("");
        setProductPrice("");
        setProductDesc("");
        setPreviewImg("");
        setCategoryId("");
        setEditId("");
        productImage.current.value = "";
        fetchProduct();
      }
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setProductName(item.productName);
    setProductPrice(item.productPrice);
    setProductDesc(item.productDesc);
    setPreviewImg(item.Image);
    setCategoryId(item.categoryId._id);
  };
  const handleDelete = async (id) => {
    try {
      const response = await instance.delete(`/api/product/delete/${id}`);
      console.log(response);
      alert(response.data.message);
      fetchProduct();
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };
  return (
    <>
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="row w-100 justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-md-5 p-4">
                <h1 className="text-center mb-4 fw-semibold">
                  {editId ? "Edit Product" : "Add Product"}
                </h1>

                <form onSubmit={handleProduct}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Product Name:
                    </label>
                    <input
                      value={productName}
                      type="text"
                      className="form-control"
                      placeholder="Enter Product Name"
                      onChange={(e) => setProductName(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Product price:
                    </label>
                    <input
                      value={productPrice}
                      type="number"
                      className="form-control"
                      placeholder="Enter Product Price"
                      onChange={(e) => setProductPrice(e.target.value)}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Product Description:
                    </label>
                    <input
                      value={productDesc}
                      type="text"
                      className="form-control"
                      placeholder="Enter Product Description"
                      onChange={(e) => setProductDesc(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Product Image:
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      ref={productImage}
                    />
                    {previewImg && (
                      <img
                        width={200}
                        height={200}
                        src={`http://localhost:3000/upload/${previewImg}`}
                      />
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Category:</label>
                    <select
                      value={categoryId}
                      className="form-select"
                      onChange={(e) => setCategoryId(e.target.value)}
                    >
                      <option value="">Select Category</option>

                      {category.map((item) => (
                        <option key={item._id} value={item._id}>
                          {item.categoryName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button className="btn btn-primary btn-lg rounded-3 w-100">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <table className="table table-bordered table-hover align-middle text-center shadow-sm">
              <thead className="table-primary">
                <tr>
                  <th>Product Name</th>
                  <th>Product Price</th>
                  <th>Product Description</th>
                  <th>Product Image</th>
                  <th>Category Name</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {product.map((item) => (
                  <tr key={item._id}>
                    <td>{item.productName}</td>
                    <td>₹{item.productPrice}</td>
                    <td>{item.productDesc}</td>
                    <td>
                      <img
                        width={90}
                        height={70}
                        src={`http://localhost:3000/upload/${item.Image}`}
                        alt={item.productName}
                      />
                    </td>
                    <td>{item?.categoryId?.categoryName}</td>
                    <td>
                      <button
                        onClick={() => handleEdit(item)}
                        className="btn btn-secondary w-25 me-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="btn btn-danger w-30 me-4"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageProduct;
