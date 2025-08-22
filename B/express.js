import axios from "axios";
import express from "express";

const app1 = express();

app1.get("/api/products", async (req, res) => {
  try {
    const fdata = await axios.get("https://fakestoreapi.com/products");
    const ofdata = fdata.data;
    res.json(ofdata); // send as JSON
  } catch (error) {
    console.error("Error fetching products:", error.message);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

const PORT = 3000;
app1.listen(PORT, () => {
  console.log(`The server is running on this port: ${PORT}`);
});
