import express from "express";
import { nanoid } from "nanoid";
import dotenv from "dotenv";
import cors from "cors";                     // ✅ You forgot this import earlier
import cookieParser from "cookie-parser";

import connectDB from "./src/config/mongo.config.js"; // ✅ Correct spelling

// Routes
import short_url from "./src/routes/short_url.route.js";
import user_routes from "./src/routes/user.routes.js";
// import auth_routes from "./src/routes/auth.routes.js";

// Controllers
import { redirectFromShortUrl } from "./src/controller/short_url.controller.js";

// Middlewares
import { errorHandler } from "./src/utils/errorHandler.js";
import { attachUser } from "./src/utils/attachUser.js";

dotenv.config();  // ✅ Correct way to load env

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// custom middleware
app.use(attachUser);

// routes
app.use("/api/user", user_routes);
// app.use("/api/auth", auth_routes);
app.use("/api/create", short_url);

// redirect short URL
app.get("/:id", redirectFromShortUrl);

// global error handler
app.use(errorHandler);

// server + database connection
app.listen(3000, () => {
  connectDB();
  console.log("Server is running on http://localhost:3000");
});
