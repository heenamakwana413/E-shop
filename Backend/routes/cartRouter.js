  const express = require("express");
  const route = express.Router();
  const verifyToken = require("../middleware/verifyToken");
  const Cart = require("../model/Cart");

  route.post("/add", verifyToken, async (req, res) => {
    try {
      const { productId, quantity } = req.body;

      const cart = await Cart.create({
        userId: req.userData.userId,
        productId: productId,
        quantity: quantity || 1,
      });

      res.status(200).json({
        message: "Product add to cart",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "server error",
      });
    }
  });

  route.get("/my-cart", verifyToken, async (req, res) => {
    try {
      const cart = await Cart.find({
        userId: req.userData.userId,
      }).populate("productId");

      res.status(200).json({
        cart: cart,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "server error",
      });
    }
  });

  route.delete("/delete-cart/:id", verifyToken, async (req, res) => {
    try {
      const { id } = req.params;
      const product = await Cart.findByIdAndDelete({ _id: id });
      res.status(200).json({
        message: "Add to Cart Product Remove..",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "server error",
      });
    }
  });

  route.put("/update-cart/:id", verifyToken, async (req, res) => {
    try {
      const { id } = req.params;
      const  quantity  = Number(req.body.quantity);
      
          if (!quantity || quantity < 1) {
      return res.status(400).json({
        message: "Invalid quantity",
      });
    }

      const updateProduct = await Cart.findOneAndUpdate(
        {
          _id: id,
          userId: req.userData.userId,
        },
        { $set: { quantity} },
        { new: true },
      );

      if (!updateProduct) {
        return res.status(404).json({
          message: "Cart Product not found..",
        });
      }
      res.status(200).json({
        message: "Quantity Updated...",
        cart: updateProduct,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "server error",
      });
    }
  });

  module.exports = route;
