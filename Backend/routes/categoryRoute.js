const express = require("express");
const upload = require("../middleware/upload");
const Category = require("../model/Category");
const verifyToken = require("../middleware/verifyToken");
const isAdmin = require("../middleware/isAdmin");
const route = express.Router();

//manage-category
route.post(
  "/manage-category",
  verifyToken,
  isAdmin,
  upload.single("categoryImage"),
  async (req, res) => {
    try {
      const { categoryName, categoryDesc } = req.body;
      const categoryImage = req.file.filename;
      console.log(categoryName, categoryDesc, categoryImage);

      const category = new Category({
        categoryName,
        categoryDesc,
        categoryImage,
      });

      await category.save();

      res.status(200).json({
        message: "Category Successfully store",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        messaage: "server error",
      });
    }
  },
);

//all-category
route.get("/all-category", async (req, res) => {
  try {
    const category = await Category.find();
    res.status(200).json({
      category: category,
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
    const category = await Category.findByIdAndDelete({ _id: id });

    res.status(200).json({
      message: "Category delete successfully!!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
});

//edit
route.put(
  "/category-edit/:editId",
  verifyToken,
  isAdmin,
  upload.single("categoryImage"),
  async (req, res) => {
    try {
      const { editId } = req.params;
      const { categoryName, categoryDesc } = req.body;
      console.log(categoryName, categoryDesc);

      const updateData = {
        categoryName,
        categoryDesc,
      };

      if (req.file) {
        updateData.categoryImage = req.file.filename;
      }

      const updateCategory = await Category.findByIdAndUpdate(
        editId,
        updateData,
      );
      if (!updateCategory) {
        return res.status(404).json({
          message: "Categoru not Found",
        });
      }
      res.status(200).json({
        message: "Category Successfully edited",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        message: "server error",
      });
    }
  },
);

module.exports = route;
