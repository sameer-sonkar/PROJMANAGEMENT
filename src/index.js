import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/index.js";
dotenv.config({
  path: "./.env",
});
connectDB()
  .then(() => {
    let port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`app is listening to the port http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.err("MongoDB connection failed", err);
  });
