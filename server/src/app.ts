import express from "express";
import { sessionMiddleware } from "./middleware/session.js";
import { errorHandler } from "./middleware/errorHandler.js";

import routes from "./routes/index.js";

const app = express();

app.use(sessionMiddleware);
app.use("/api", routes);
app.use(errorHandler);
export default app;
