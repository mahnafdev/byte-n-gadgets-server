// Import/Require dependencies
const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const dotenv = require("dotenv").config();
const cors = require("cors");
// Initialize Express App and Port
const app = express();
const port = 5100;

// Use middlewares globally in the app
app.use(express.json());
app.use(
	cors({
		origin: ["http://localhost:3000", "https://byte-n-gadgets.vercel.app"],
	}),
);

// MongoDB URI
const db_uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@professorcluster.rlegbqz.mongodb.net/?retryWrites=true&w=majority&appName=ProfessorCluster`;

// MongoDB Client initialization & configuration
const db_client = new MongoClient(db_uri, {
	serverApi: {
		version: ServerApiVersion.v1,
		strict: true,
		deprecationErrors: true,
	},
});

// API run function
const run = async () => {
	try {
		// Connect MongoClient to Server (turn off in deployment)
		// await db_client.connect();
		// Access the database
		const db = db_client.db("byte_n_gadgets");
		// Initialize collections
		const gadgetsColl = db.collection("gadgets");
		// GET /gadgets: Get all gadgets with limit
		app.get("/gadgets", async (req, res) => {
			const { limit } = req.query;
			const query = {};
			const result = await gadgetsColl
				.find(query)
				.limit(limit ? parseInt(limit) : 0)
				.toArray();
			res.send(result);
		});
		// GET /gadgets/:id: Get a single gadget
		app.get("/gadgets/:id", async (req, res) => {
			const id = req.params.id;
			const query = { _id: new ObjectId(id) };
			const result = await gadgetsColl.findOne(query);
			res.send(result);
		});
		// POST /gadgets: Insert a single gadget
		app.post("/gadgets", async (req, res) => {
			const newGadget = req.body;
			const result = gadgetsColl.insertOne(newGadget);
			res.status(201).send(result);
		});
		// Send a ping command to confirm connection with MongoDB
		// await db_client.db("admin").command({ ping: 1 });
		// console.log("Pinged. Successfully connected to MongoDB!");
	} finally {
		// Don't close the client after finishing tasks
		// await db_client.close();
	}
};
// Call the function
run().catch(console.dir);

// Home page route
app.get("/", (req, res) => {
	res.send(
		'<h1 style="font-family: sans-serif; text-align: center;">ByteNGadgets is digitalizing in every byte</h1>',
	);
});

// Listen to the port
app.listen(port, () => {
	console.log(`ByteNGadgets server is running on port ${port}`);
});
