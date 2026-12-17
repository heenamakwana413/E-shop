const express = require("express");
const upload = require("../middleware/upload");
const Product = require("../model/Product");
const verifyToken = require("../middleware/verifyToken");
const isAdmin = require("../middleware/isAdmin");
const route = express.Router();

//manage-product
route.post(
  "/product-Managment",
  verifyToken,
  isAdmin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { productName, productPrice, productDesc, categoryId } = req.body;
      const Image = req.file.filename;
      console.log(productName, productPrice, productDesc, Image);

      const product = new Product({
        productName,
        productPrice,
        productDesc,
        Image,
        categoryId,
      });

      await product.save();

      res.status(200).json({
        messaage: "Product Suceessfully store",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        messaage: "server error",
      });
    }
  },
);

  route.put(
    "/product-edit/:editId",
    verifyToken,
    isAdmin,
    upload.single("image"),
    async (req, res) => {
      try {
        const { editId } = req.params;
        const { productName, productPrice, productDesc, categoryId } = req.body;
    
        const updateData = {
          productName,
          productPrice,
          productDesc,
          categoryId,
        };

        if (req.file) {
          updateData.Image = req.file.filename;
        }

        const updatedProduct = await Product.findByIdAndUpdate(
          editId,
          updateData,
        );
        if (!updatedProduct) {
          return res.status(404).json({
            message: "Product not found",
          });
        }
        res.status(200).json({
          messaage: "Product Suceessfully Edit",
        });
      } catch (error) {
        console.log(error);
        res.status(500).json({
          messaage: "server error",
        });
      }
    },
  );

//get
route.get("/all-product", async (req, res) => {
  try {
    const product = await Product.find().populate("categoryId");
    res.status(200).json({
      product: product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      messaage: "server error",
    });
  }
});

//delete
route.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const product = await Product.findByIdAndDelete({ _id: id });
    res.status(200).json({
      message: "product delete successfully!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
});

module.exports = route;
