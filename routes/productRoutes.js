const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer({ dest: "uploads/" }); // OK simple version

const {
  addProduct,
  getProducts,
  deleteProduct
} = require("../controllers/productController");

router.post("/", upload.single("image"), addProduct);
router.get("/", getProducts);
router.delete("/:id", deleteProduct);

module.exports = router;