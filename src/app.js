import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { requestLogger } from "./logger/index.js";
import { errorHandler } from "./handler/error.handler.js";

const app = express();

app.use(cors());

app.use(requestLogger);

app.use("/", routes);

app.use(errorHandler);

export default app;
