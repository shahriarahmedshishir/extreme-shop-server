const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.wg8tkho.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const database = client.db("extreme-shop");
    const productCollection = database.collection("ext.shop");
    const orderCollection = database.collection("ext.order");

    app.get("/products/smartphones", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Smartphones" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching smartphones:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/laptops", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Laptops" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching laptops:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/headphones", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Headphones" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching headphones:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/smartwatches", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Smartwatches" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching smartwatches:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/gaming", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Gaming" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching gaming products:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/tshirts", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "T-Shirts" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching t-shirts:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/jackets", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Jackets" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching jackets:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/sneakers", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Sneakers" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching sneakers:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/hoddies", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Hoddies" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching hoodies:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/products/accessories", async (req, res) => {
      try {
        const cursor = productCollection.find({ category: "Accessories" });
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching accessories:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });
    app.get("/corders", async (req, res) => {
      try {
        const cursor = orderCollection.find();
        const result = await cursor.toArray();
        res.send(result);
      } catch (error) {
        console.error("Error fetching accessories:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });
    app.delete("/corders/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await orderCollection.deleteOne(query);
      res.send(result);
    });

    app.post("/products", async (req, res) => {
      try {
        const product = req.body;
        const result = await productCollection.insertOne(product);
        res.send(result);
      } catch (error) {
        console.error("Error posting new product:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });
    app.post("/orders", async (req, res) => {
      try {
        const orders = req.body;
        const result = await orderCollection.insertOne(orders);
        res.send(result);
      } catch (error) {
        console.error("Error posting new product:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    app.get("/product/:id", async (req, res) => {
      try {
        const id = req.params.id;
        const query = { _id: new ObjectId(id) };
        const result = await productCollection.findOne(query);

        if (result) {
          res.send(result);
        } else {
          res.status(404).send({ message: "Product not found" });
        }
      } catch (error) {
        console.error("Error fetching single product:", error);
        res.status(500).send({ message: "Internal Server Error" });
      }
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
  }
}
run().catch(console.dir);
app.listen(port, () => {
  console.log(`on port ${port}`);
});
