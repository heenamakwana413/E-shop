import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Layout from "./Layout/Layout.jsx";
import Login from "./pages/Login.jsx";
import NoFound from "./pages/NoFound.jsx";
import Shop from "./pages/Shop.jsx";
import Register from "./pages/Register.jsx";
import ManageUser from "./pages/ManageUser.jsx";
import ManageProduct from "./pages/ManageProduct.jsx";
import ManageCategory from "./pages/ManageCategory.jsx";
import AddtoCart from "./pages/AddtoCart.jsx";
import MyAccount from "./pages/MyAccount.jsx";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/sign-in" element={<Login />} />
            <Route path="/sign-up" element={<Register />} />
            <Route path="/my-account" element={<MyAccount />} />
            
            <Route path="*" element={<NoFound />} />
            <Route path="/manage-user" element={<ManageUser />} />
            <Route path="/manage-product" element={<ManageProduct />} />
            <Route path="/manage-category" element={<ManageCategory />} />
            <Route path="/add-cart" element={<AddtoCart/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
