import express from "express";
import { logger,timeLogger } from "./middlewares/logger.middleware.js";
import routes from "./routes/index.js"

const app = express();

// middleware
app.use(express.json());
app.use(logger);
app.use(timeLogger)


//api routes
app.use("/api", routes);

export default app;