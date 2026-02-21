const express = require("express");
const cors = require("cors");

const productsRoutes = require("./routes/products.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productsRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API funcionando 🚀" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});