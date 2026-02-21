const express = require("express");
const router = express.Router();

const ProductsController = require("../controllers/products.controller");

router.get("/", ProductsController.getAll);

module.exports = router;