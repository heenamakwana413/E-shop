import React, { useEffect, useRef, useState } from "react";
import instance from "../AxiosInstance/AxiosInstance";

const ManageUser = () => {
  const [user, setUser] = useState([]);
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const fileRef = useRef();

  const [editId, setEditId] = useState("");
  const [previewImg, setPreviewImg] = useState("");

  const fetchUser = async () => {
    try {
      const response = await instance.get("/api/user/all-user");
      console.log(response.data.user);
      setUser(response.data.user);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleUser = async (e) => {
    e.preventDefault();

    const file = fileRef.current.files[0];

    if (!file) {
      alert("Please select a profile image");
      return;
    }

    const formData = new FormData();
    formData.append("fullname", fullname);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("role", role);

    if (file) {
      formData.append("file", file);
    }

    try {
      if (editId) {
        const response = await instance.put(
          `/api/user/user-edit/${editId}`,
          formData,
        );
        alert(response.data.message);
        setFullname("");
        setEmail("");
        setPassword("");
        setRole("user");
        setEditId("");
        setPreviewImg("");
        fileRef.current.value ="";
        fetchUser();
      } else {
        const response = await instance.post("/api/user/register", formData);
        alert(response.data.message);

        setFullname("");
        setEmail("");
        setPassword("");
        setRole("user");
        setEditId("");
        setPreviewImg("");
        fileRef.current.value = "";

        fetchUser();
      }
    } catch (error) {
      console.log(error);
      alert(error.response.data.message);
    }
  };

  const handleEdit = (item) => {
    setFullname(item.fullname);
    setEmail(item.email);
    setRole(item.role);
    setPassword("");
    setEditId(item._id);
    setPreviewImg(item.image);
  };

  const handleDelete = async (id) => {
    try {
      const response = await instance.delete(`/api/user/delete/${id}`);
      alert(response.data.message);
      fetchUser();
    } catch (error) {
      console.log(error);
     alert(error.response.data.message);
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-md-5 p-4">
                <h1 className="text-center mb-4 fw-semibold">
                  {editId ? "Edit User" : "Add User"}
                </h1>

                <form onSubmit={handleUser}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Full Name:</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Full Name"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Email:</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Password:</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Profile Image:
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      ref={fileRef}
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

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Role:</label>
                    <select
                      className="form-select"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-3"
                  >
                    Add User
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5 mb-5">
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle text-center shadow-sm">
            <thead className="table-primary">
              <tr>
                <th>Full Name</th>
                <th>Email ID</th>
                <th>Profile Image</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {user.map((item) => (
                <tr key={item._id}>
                  <td>{item.fullname}</td>
                  <td>{item.email}</td>
                  <td>
                    <img
                      src={`http://localhost:3000/upload/${item.image}`}
                      width={100}
                      height={60}
                      alt="User Profile"
                    />
                  </td>
                  <td>{item.role}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="btn btn-secondary btn-sm me-2"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="btn btn-danger btn-sm"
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
    </>
  );
};

export default ManageUser;
