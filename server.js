require("dotenv").config();   

const express = require("express");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT;


app.use(express.json());






function readProducts() {
  const data = fs.readFileSync("products.json");
  return JSON.parse(data);
}

 
function saveProducts(products) {
  fs.writeFileSync("products.json", JSON.stringify(products, null, 2));
}
// For all prodcs
 app.get("/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

 
// For single single prodcs
app.get("/product/:id", (req, res) => {
  const products = readProducts();
  const product = products.find(p => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// Adding NEw prodcsss(POST methid!).
app.post("/product/:id", (req, res) => {
  const products = readProducts();

  const newProduct = {
    id: req.params.id,
    name: req.body.name,
    price: req.body.price,
    category: req.body.category
  };

  products.push(newProduct);
  saveProducts(products);

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct
  });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
