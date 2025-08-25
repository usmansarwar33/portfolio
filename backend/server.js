// const express = require('express')
// const { MongoClient } = require('mongodb');
// const dotenv = require('dotenv')
// dotenv.config()
// const bodyparser=require ('body-parser')
// const cors=require('cors')

// // Connection URL
// const url = 'mongodb://localhost:27017';
// const client = new MongoClient(url);

// // Database Name
// const dbName = 'passop';
// const app = express()

// // console.log(process.env.MONGO_URI) // remove this after you've confirmed it is working
// const port = 2000
// app.use(bodyparser.json())
// app.use(cors())

// client.connect();

// //Get all passwords
// app.get('/', async (req, res) => {
//   const db = client.db(dbName)
//   const collection=db.collection('Passwords');
//   const findResult = await collection.find({}).toArray();
//   res.json(findResult)
// })

// //Save a passwords
// app.post('/', async (req, res) => {
//   const password = req.body;
//   const db = client.db(dbName);
//   const collection = db.collection('Passwords');
//   const result = await collection.insertOne(password); // yahan 'result'
//   res.send({ success: true, insertedId: result.insertedId }); // yahan bhi 'result'
// });


// //Delete a password by ID
// app.delete('/', async (req, res) => {
//   const password = req.body;
//   const db = client.db(dbName);
//   const collection = db.collection('Passwords');
//   const result = await collection.deleteOne(password); // yahan 'result'
//   // res.send({ success: true, insertedId: result.insertedId }); // yahan bhi 'result'
//   res.send({ success: true, deletedCount: result.deletedCount });

// });


// app.listen(port, () => {

//   console.log(`Example app listening on http://localhost:${port}`)
// })





const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "passop"; // tumhara database ka naam

let collection;

async function connectDB() {
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        const db = client.db(dbName);
        collection = db.collection("documents"); // tumhara collection ka naam
    } catch (err) {
        console.error("❌ MongoDB connection error:", err);
    }
}
connectDB();

// 📌 GET all passwords
app.get("/", async (req, res) => {
    try {
        const passwords = await collection.find({}).toArray();
        res.json(passwords);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch passwords" });
    }
});

// 📌 Save new password
app.post("/", async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: "No data provided" });
        }
        const result = await collection.insertOne(req.body);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Failed to save password" });
    }
});

// 📌 Delete password by id
app.delete("/", async (req, res) => {
    try {
        const { id } = req.body;
        const result = await collection.deleteOne({ id: id });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Failed to delete password" });
    }
});

// 📌 Edit password by id
app.put("/", async (req, res) => {
    try {
        const { id, site, username, password } = req.body;
        const result = await collection.updateOne(
            { id: id },
            { $set: { site, username, password } }
        );
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Failed to update password" });
    }
});

app.listen(2000, () => {
    console.log("🚀 Server running on port 2000");
});

