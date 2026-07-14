import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});
import app from "./app.js";
import connectDB from "./db/index.js";

connectDB()
  .then(() => {
    let port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`app is listening to the port http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed", err);
  });
