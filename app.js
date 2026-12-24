import express from "express"; // Import express
import dotenv from "dotenv"; // Import dotenv
import routes from "./routes/routes.js";
import connectDB from "./db/connect.js";
import bodyParser from "body-parser";

dotenv.config(); // Load environment variables

const app = express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use("/", routes);

const PORT = process.env.PORT || 5000;

const init = async () => {
  try {
    await connectDB(process.env.DB);
    console.log("Connected to the database...");
    app.listen(PORT, () => console.log(`Listening on port: ${PORT}`));
  } catch (err) {
    console.error("Failed to connect to the database:", err);
    process.exit(1); // Exit the process on failure
  }
};

init();
