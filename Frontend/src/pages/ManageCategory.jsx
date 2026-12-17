import React, { useEffect, useRef, useState } from "react";
import instance from "../AxiosInstance/AxiosInstance";

const ManageCategory = () => {
  const [categoryName, setcategoryName] = useState("");
  const [categoryDesc, setcategoryDesc] = useState("");
  const image = useRef();

  //edit
  const [editId, setEditId] = useState("");
  const [previewImg, setPreviewImg] = useState("");

  const [category, setCategory] = useState([]);
  const fetchCategory = async () => {
    try {
      const category = await instance.get("api/category/all-category");
      console.log(category.data.category);
      setCategory(category.data.category);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const handleCategory = async (e) => {
    e.preventDefault();
    console.log(categoryName);
    console.log(categoryDesc);
    console.log(image.current.files[0]);
    const categoryImage = image.current.files[0];

    const formData = new FormData();
    formData.append("categoryName", categoryName);
    formData.append("categoryDesc", categoryDesc);

    if (categoryImage) {
      formData.append("categoryImage", categoryImage);
    }

    try {
      if (editId) {
        const response = await instance.put(
          `/api/category/category-edit/${editId}`,
          formData,
        );
        alert(response.data.message);
        setcategoryName("");
        setcategoryDesc("");
        setPreviewImg("");
        setEditId("");
        image.current.value = "";
        fetchCategory();
      } else {
        const response = await instance.post(
          "/api/category/manage-category",
          formData,
        );
        console.log(response);
        setcategoryName("");
        setcategoryDesc("");
        image.current.value = "";
        fetchCategory();
      }
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };
  const handleDelete = async (id) => {
    try {
      const response = await instance.delete(`/api/category/delete/${id}`);
      console.log(response);
      alert(response.data.message);
      fetchCategory();
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const handleEdit = (item) => {
    setEditId(item._id);
    setcategoryName(item.categoryName);
    setcategoryDesc(item.categoryDesc);
    setPreviewImg(item.categoryImage);
  };
  return (
    <>
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="row w-100 justify-content-center">
          <div className="col-md-6  col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-md-5 p-4">
                <h1 className="text-center mb-4 fw-semibold">
                  {editId ? "Edit Category item" : "Add Category"}
                </h1>

                <form onSubmit={handleCategory}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Category Name:
                    </label>
                    <input
                      type="text"
                      value={categoryName}
                      className="form-control"
                      placeholder="Category Name"
                      onChange={(e) => setcategoryName(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Category Description:
                    </label>
                    <input
                      type="text"
                      value={categoryDesc}
                      className="form-control"
                      placeholder="Category Descriptiion"
                      onChange={(e) => setcategoryDesc(e.target.value)}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Category Image:
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      ref={image}
                      required
                    />

                    {previewImg && (
                      <img
                        src={`http://localhost:3000/upload/${previewImg}`}
                        width={100}
                        height={100}
                      />
                    )}
                  </div>
                  <button className="btn btn-primary btn-lg w-100 rounded-3">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5">
        <div className="row ">
          <div className="col-12">
            <table className="table table-border table-hover align-middle text-center shadow-sm">
              <thead className="table-primary">
                <tr>
                  <td>Category Name</td>
                  <td>Category Desc</td>
                  <td>Category Image</td>
                  <td>Action</td>
                </tr>
              </thead>

              <tbody>
                {category.map((item) => (
                  <tr key={item._id}>
                    <td>{item.categoryName}</td>
                    <td>{item.categoryDesc}</td>
                    <td>
                      <img
                        height={60}
                        width={100}
                        src={`http://localhost:3000/upload/${item.categoryImage}`}
                        alt=""
                      />
                    </td>
                    <td>
                      <button
                        onClick={() => handleEdit(item)}
                        className="btn btn-secondary me-3 w-25"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="btn btn-danger me-3 w-25"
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

export default ManageCategory;
