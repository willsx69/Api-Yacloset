const connection = require("../database/connection");

const ProductsController = {

  async getAll(req, res) {
    try {
      const [rows] = await connection.query("SELECT * FROM products");
      return res.json(rows);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

};

module.exports = ProductsController;