const express = require("express");
const upload = require("../middleware/upload");
const User = require("../model/User");
const route = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken = require("../middleware/verifyToken");

route.post("/register", upload.single("file"), async (req, res) => {
  try {
    const { fullname, email, password } = req.body;
    const file = req.file.filename;
    console.log(fullname, email, password, file);

    const hashPassword = await bcrypt.hash(password, 10);
    //send in mongoDB
    const user = new User({
      fullname,
      email,
      password: hashPassword,
      image: file,
      role: "user",
    });

    await user.save();

    res.status(200).json({
      message: "Register successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
});
route.get("/all-user", verifyToken, async (req, res) => {
  try {
    const user = await User.find();
    res.status(200).json({
      user: user,
    });
  } catch (err) {
    res.status(500).json({
      message: "server error",
      err: "err",
    });
  }
});

route.post("/login", async (req, res) => {
  try {
    console.log(req.body);
    const { email, password } = req.body;
    console.log(email, password);
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "Email Not Found",
      });
    }
    const matchPassword = await bcrypt.compare(password, user.password);

    if (!matchPassword) {
      return res.status(401).json({
        message: "password invalid",
      });
    }

    const token = await jwt.sign({ id: user._id }, "secretKey", {
      expiresIn: "1D",
    });

    res.status(200).json({
      message: "Login successffully..1",
      token: token,
      userId: user._id,
      userEmail: user.email,
      userFullname: user.fullname,
      userRole: user.role,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      messaage: "server error",
    });
  }
});

route.put("/user-edit/:editId", upload.single("file"), async (req, res) => {
  try {
    const { editId } = req.params;
    const { fullname, email, password, role } = req.body;
    console.log(fullname, email, password, role);

    const updateData = {
      fullname,
      email,
      role,
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updateUser = await User.findByIdAndUpdate(editId, updateData, {
      new: true,
    });

    if (!updateUser) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }
    res.status(200).json({
      message: "User edited Successfully...",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
});
route.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const user = await User.findByIdAndDelete({ _id: id });
    res.status(200).json({
      message: "User delete succesfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

route.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({
        messaage: "user not found",
      });
    }
    res.status(200).json({
      message: "profile fetch succesfully",
      user: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      messaage: "server error",
    });
  }
});
module.exports = route;
